import React from 'react';
import styled from 'styled-components';
import { breakpoints } from './Media';
import Heading from './Heading';

const Wrap = styled.section`
    margin: 80px 0;
    scroll-margin-top: 40px;

    @media (min-width: ${breakpoints.mobileMax}) {
        margin: 130px 0;
    }
`;

function Section({ id, title, children }) {
    return (
        <Wrap id={id} aria-labelledby={`${id}-title`}>
            <Heading id={`${id}-title`}>{title}</Heading>
            {children}
        </Wrap>
    );
}

export default Section;
