import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const Launcher = styled.button`
    position: fixed;
    right: 20px;
    bottom: calc(20px + env(safe-area-inset-bottom));
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 20px;
    border: 0;
    border-radius: 24px;
    background-color: #1f7a8c;
    color: #ffffff;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 20px rgb(0 0 0 / 18%);

    &:hover {
        background-color: #18616f;
    }

    &:focus-visible {
        outline: 3px solid #000000;
        outline-offset: 3px;
    }

    &[data-open='true'] {
        visibility: hidden;
    }

    @media print {
        display: none;
    }
`;

const LABELS = {
    idle: 'Ask about Adit',
    loading: 'Opening…',
    failed: "Couldn't open. Try again",
};

function ChatLauncher() {
    const [Panel, setPanel] = useState(null);
    const [status, setStatus] = useState('idle');
    const [isOpen, setIsOpen] = useState(false);
    const launcherRef = useRef(null);
    const wasOpen = useRef(false);

    // The launcher is hidden while the chat is open, so the browser cannot
    // return focus to it until it is visible again.
    useEffect(() => {
        if (wasOpen.current && !isOpen) launcherRef.current.focus();
        wasOpen.current = isOpen;
    }, [isOpen]);

    async function open() {
        if (!Panel) {
            setStatus('loading');
            try {
                const { default: ChatPanel } = await import('./ChatPanel');
                setPanel(() => ChatPanel);
            } catch {
                setStatus('failed');
                return;
            }
            setStatus('idle');
        }
        setIsOpen(true);
    }

    return (
        <>
            <Launcher
                ref={launcherRef}
                type='button'
                aria-haspopup='dialog'
                aria-expanded={isOpen}
                data-open={isOpen}
                onClick={open}
            >
                <svg
                    width='20'
                    height='20'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinejoin='round'
                    aria-hidden='true'
                >
                    <path d='M4 4h16v12H9l-5 4V4Z' />
                </svg>
                {LABELS[status]}
            </Launcher>
            {Panel && (
                <Panel isOpen={isOpen} onClose={() => setIsOpen(false)} />
            )}
        </>
    );
}

export default ChatLauncher;
