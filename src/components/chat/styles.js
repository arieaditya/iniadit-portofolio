import styled, { createGlobalStyle } from 'styled-components';

export const MOBILE_QUERY = '(max-width: 599px)';

export const ScrollLock = createGlobalStyle`
    html:has(dialog:modal) {
        overflow: hidden;
    }
`;

export const Panel = styled.dialog`
    position: fixed;
    inset: auto 20px 20px auto;
    z-index: 11;
    flex-direction: column;
    box-sizing: border-box;
    width: 390px;
    height: min(620px, calc(100dvh - 40px));
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    overflow: hidden;
    border: 1px solid #d9d9d9;
    border-radius: 12px;
    background-color: #ffffff;
    color: #222222;
    font-size: 15px;
    line-height: 1.6;
    box-shadow: 0 12px 40px rgb(0 0 0 / 18%);

    &[open] {
        display: flex;
    }

    @media ${MOBILE_QUERY} {
        inset: 0;
        width: 100%;
        height: 100dvh;
        border: 0;
        border-radius: 0;
    }

    @media print {
        &[open] {
            display: none;
        }
    }

    button,
    textarea {
        font: inherit;
    }

    button {
        cursor: pointer;
    }

    a {
        color: #18616f;
        text-decoration: underline;
        text-underline-offset: 2px;
    }

    :focus-visible {
        outline: 2px solid #1f7a8c;
        outline-offset: 2px;
    }
`;

export const Header = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 12px 12px 20px;
    border-bottom: 1px solid #e4e4e4;

    h2 {
        margin: 0;
        font-size: 17px;
    }

    button {
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        border: 0;
        border-radius: 50%;
        background: none;
        color: #222222;

        &:hover {
            background-color: #f2f2f2;
        }
    }
`;

export const Messages = styled.div`
    flex: 1;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 20px;
`;

const Bubble = styled.p`
    width: fit-content;
    max-width: 88%;
    margin: 0;
    padding: 10px 14px;
    border-radius: 12px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
`;

export const Question = styled(Bubble)`
    margin: 20px 0 12px auto;
    background-color: #1f7a8c;
    color: #ffffff;
`;

export const Answer = styled(Bubble)`
    background-color: #f2f4f5;
`;

export const Suggestions = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    margin-top: 16px;

    button {
        min-height: 44px;
        padding: 8px 16px;
        border: 1px solid #1f7a8c;
        border-radius: 22px;
        background-color: #ffffff;
        color: #18616f;
        text-align: left;

        &:hover {
            background-color: #eef6f8;
        }
    }
`;

export const Sources = styled.p`
    margin: 8px 0 0 0;
    color: #595959;
    font-size: 13px;

    a + a {
        margin-left: 12px;
    }
`;

export const ErrorMessage = styled.div`
    margin-top: 8px;
    color: #a12622;

    button {
        display: block;
        min-height: 44px;
        padding: 0;
        border: 0;
        background: none;
        color: #18616f;
        font-weight: 700;
        text-decoration: underline;
    }
`;

export const Thinking = styled.span`
    display: flex;
    align-items: center;
    gap: 10px;
    color: #595959;
`;

export const Form = styled.form`
    padding: 12px 20px calc(12px + env(safe-area-inset-bottom));
    border-top: 1px solid #e4e4e4;

    > div {
        display: flex;
        align-items: flex-end;
        gap: 8px;
    }

    textarea {
        flex: 1;
        field-sizing: content;
        box-sizing: border-box;
        min-width: 0;
        min-height: 46px;
        max-height: 130px;
        padding: 10px 14px;
        resize: none;
        border: 1px solid #767676;
        border-radius: 12px;
        background-color: #ffffff;
        color: #222222;
        /* iOS zooms the page when a focused field is smaller than 16px. */
        font-size: 16px;
        line-height: 1.5;
    }

    button {
        flex: none;
        height: 46px;
        padding: 0 16px;
        border: 0;
        border-radius: 12px;
        background-color: #1f7a8c;
        color: #ffffff;
        font-weight: 700;

        &:hover {
            background-color: #18616f;
        }

        &[aria-disabled='true'] {
            background-color: #6b6b6b;
            cursor: not-allowed;
        }
    }

    small {
        display: block;
        margin-top: 10px;
        color: #595959;
        font-size: 12px;
        line-height: 1.5;
    }
`;

export const VisuallyHidden = styled.div`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
`;
