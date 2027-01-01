import React, { useEffect, useId, useRef, useState } from 'react';
import { ThinkingOrb } from 'thinking-orbs';
import { links } from '../../data/profile';
import useChat from './useChat';
import {
    Answer,
    ErrorMessage,
    Form,
    Header,
    Messages,
    MOBILE_QUERY,
    Panel,
    Question,
    ScrollLock,
    Sources,
    Suggestions,
    Thinking,
    VisuallyHidden,
} from './styles';

const SUGGESTIONS = [
    'What does Adit specialize in?',
    'Does Adit have backend experience?',
    'What is Sungnikah?',
];

const withEmailLink = (text) =>
    text.split(links.email).flatMap((part, i) =>
        i
            ? [
                  <a key={i} href={`mailto:${links.email}`}>
                      {links.email}
                  </a>,
                  part,
              ]
            : [part]
    );

function getAnnouncement(turn) {
    if (!turn) return '';
    if (turn.status === 'loading') return 'Writing an answer';
    return turn.status === 'failed' ? turn.error : turn.answer;
}

function ChatPanel({ isOpen, onClose }) {
    const [draft, setDraft] = useState('');
    const { turns, isBusy, ask, retry } = useChat();
    const titleId = useId();
    const dialogRef = useRef(null);
    const messagesRef = useRef(null);
    const inputRef = useRef(null);
    const latest = turns.at(-1);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!isOpen || dialog.open) return;
        // The chat covers the whole screen on phones, so the page behind it
        // must be out of reach. Focus stays off the input there to keep the
        // on-screen keyboard from hiding the suggestions.
        if (window.matchMedia(MOBILE_QUERY).matches) {
            dialog.showModal();
        } else {
            dialog.show();
            inputRef.current.focus();
        }
    }, [isOpen]);

    useEffect(() => {
        if (!latest) return;
        const messages = messagesRef.current;
        messages.scrollTop = messages.scrollHeight;
    }, [latest]);

    const close = () => dialogRef.current.close();

    function submit(event) {
        event.preventDefault();
        if (ask(draft)) setDraft('');
    }

    function askSuggestion(question) {
        ask(question);
        dialogRef.current.focus();
    }

    function retryLatest() {
        retry();
        dialogRef.current.focus();
    }

    function handleInputKey(event) {
        if (
            event.key === 'Enter' &&
            !event.shiftKey &&
            !event.nativeEvent.isComposing
        ) {
            submit(event);
        }
    }

    function handlePanelKey(event) {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
            event.preventDefault();
            close();
        }
    }

    function handleSourceClick() {
        if (window.matchMedia(MOBILE_QUERY).matches) close();
    }

    return (
        <Panel
            ref={dialogRef}
            tabIndex={-1}
            aria-labelledby={titleId}
            onClose={onClose}
            onKeyDown={handlePanelKey}
        >
            <ScrollLock />
            <Header>
                <h2 id={titleId}>Ask about Adit</h2>
                <button type='button' aria-label='Close chat' onClick={close}>
                    <svg
                        width='20'
                        height='20'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        aria-hidden='true'
                    >
                        <path d='M5 5l14 14M19 5L5 19' />
                    </svg>
                </button>
            </Header>
            <Messages
                ref={messagesRef}
                role='region'
                aria-label='Conversation'
                tabIndex={0}
            >
                <Answer>
                    Hi! I’m an AI assistant. Ask me about Adit’s experience,
                    skills, or projects, in English or Indonesian.
                </Answer>
                {!turns.length && (
                    <Suggestions>
                        {SUGGESTIONS.map((question) => (
                            <button
                                key={question}
                                type='button'
                                onClick={() => askSuggestion(question)}
                            >
                                {question}
                            </button>
                        ))}
                    </Suggestions>
                )}
                {turns.map(({ id, question, answer, status, sources, error }) => (
                    <div key={id}>
                        <Question>{question}</Question>
                        {(answer || status === 'loading') && (
                            <Answer>
                                {answer ? (
                                    withEmailLink(answer)
                                ) : (
                                    <Thinking aria-hidden='true'>
                                        <ThinkingOrb
                                            state='searching'
                                            size={20}
                                            theme='light'
                                            color='#1f7a8c'
                                        />
                                        Thinking…
                                    </Thinking>
                                )}
                            </Answer>
                        )}
                        {sources?.length > 0 && (
                            <Sources>
                                Read more:{' '}
                                {sources.map(({ title, url }) => (
                                    <a
                                        key={url}
                                        href={url}
                                        onClick={handleSourceClick}
                                        {...(url.startsWith('http') && {
                                            target: '_blank',
                                            rel: 'noreferrer',
                                        })}
                                    >
                                        {title}
                                    </a>
                                ))}
                            </Sources>
                        )}
                        {status === 'failed' && (
                            <ErrorMessage>
                                {withEmailLink(error)}
                                {id === latest.id && (
                                    <button type='button' onClick={retryLatest}>
                                        Try again
                                    </button>
                                )}
                            </ErrorMessage>
                        )}
                    </div>
                ))}
            </Messages>
            <VisuallyHidden role='status'>
                {getAnnouncement(latest)}
            </VisuallyHidden>
            <Form onSubmit={submit}>
                <div>
                    <textarea
                        ref={inputRef}
                        rows={1}
                        maxLength={2000}
                        aria-label='Your question'
                        placeholder='Ask a question'
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        onKeyDown={handleInputKey}
                    />
                    <button
                        type='submit'
                        aria-disabled={isBusy || !draft.trim()}
                    >
                        Send
                    </button>
                </div>
                <small>
                    AI answers can be wrong. Questions go to Google Gemini and
                    may be used to improve Google products, so please don’t
                    share private information.
                </small>
            </Form>
        </Panel>
    );
}

export default ChatPanel;
