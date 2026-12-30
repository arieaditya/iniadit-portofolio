import React from 'react';
import styled from 'styled-components';
import { links } from '../data/profile';

const Email = styled.div`
    color: black;
    font-weight: 700;
    padding-bottom: 5px;
    border-bottom: 2px solid black;
    display: inline-block;
    transition: border-bottom 0.2s;

    &:hover {
        border-bottom: 2px solid transparent;
    }
`;

function ContactEmail() {
    return (
        <>
            <a href={`mailto:${links.email}`}>
                <Email>{links.email}</Email>
            </a>
        </>
    );
}

export default ContactEmail;
