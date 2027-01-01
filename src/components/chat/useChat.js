import { useEffect, useRef, useState } from 'react';

const MAX_HISTORY = 11;
const OFFLINE = 'Could not connect. Please check your connection and try again.';
const TOO_FAST =
    'That was a lot of questions at once. Please wait a minute and try again.';

async function* readEvents(body) {
    const reader = body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '';
    for (;;) {
        const { done, value } = await reader.read();
        if (done) return;
        buffer += value;
        const lines = buffer.split('\n');
        buffer = lines.pop();
        for (const line of lines) yield JSON.parse(line);
    }
}

async function getError(response) {
    if (response.status === 429) return TOO_FAST;
    const { error } = await response.json().catch(() => ({}));
    return error || 'Something went wrong. Please try again.';
}

const toHistory = (turns) =>
    turns
        .filter(({ status }) => status === 'done')
        .flatMap(({ question, answer }) => [
            { role: 'user', content: question },
            { role: 'assistant', content: answer },
        ])
        .slice(-MAX_HISTORY);

function useChat() {
    const [turns, setTurns] = useState([]);
    const request = useRef(null);
    const nextId = useRef(0);
    const isBusy = turns.at(-1)?.status === 'loading';

    useEffect(() => () => request.current?.abort(), []);

    async function run(previous, question) {
        const id = nextId.current++;
        const update = (getChanges) =>
            setTurns((current) =>
                current.map((turn) =>
                    turn.id === id ? { ...turn, ...getChanges(turn) } : turn
                )
            );
        const failWith = (error) =>
            update(() => ({ status: 'failed', error }));

        setTurns([...previous, { id, question, answer: '', status: 'loading' }]);
        request.current = new AbortController();

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({
                    messages: [
                        ...toHistory(previous),
                        { role: 'user', content: question },
                    ],
                }),
                signal: request.current.signal,
            });
            if (!response.ok) {
                failWith(await getError(response));
                return;
            }

            let isComplete = false;
            for await (const event of readEvents(response.body)) {
                if (event.error) {
                    failWith(event.error);
                    return;
                }
                if (event.text) {
                    update(({ answer }) => ({ answer: answer + event.text }));
                }
                if (event.sources) {
                    isComplete = true;
                    update(() => ({ status: 'done', sources: event.sources }));
                }
            }
            if (!isComplete) failWith(OFFLINE);
        } catch (error) {
            if (error.name !== 'AbortError') failWith(OFFLINE);
        }
    }

    function ask(text) {
        const question = text.trim();
        if (!question || isBusy) return false;
        run(turns, question);
        return true;
    }

    function retry() {
        run(turns.slice(0, -1), turns.at(-1).question);
    }

    return { turns, isBusy, ask, retry };
}

export default useChat;
