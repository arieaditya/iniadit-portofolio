import React from 'react';
import styled from 'styled-components';
import { breakpoints } from './Media';
import { experience } from '../data/profile';

const Job = styled.article`
    padding: 32px 0;
    border-top: 1px solid #e4e4e4;

    &:first-of-type {
        margin-top: 40px;
    }

    @media (min-width: ${breakpoints.mobileMax}) {
        display: grid;
        grid-template-columns: 1fr 2fr;
        gap: 40px;
        padding: 40px 0;
    }
`;

const Role = styled.h3`
    margin: 0;
    font-size: 20px;
    line-height: 1.4;
    letter-spacing: 0.02em;
`;

const Meta = styled.p`
    margin: 6px 0 0 0;
    color: #696969;
    line-height: 1.6;
`;

const Highlights = styled.ul`
    margin: 20px 0 0 0;
    padding-left: 20px;
    color: #4a4a4a;
    line-height: 1.75;

    li + li {
        margin-top: 10px;
    }

    li::marker {
        color: #1f7a8c;
    }

    @media (min-width: ${breakpoints.mobileMax}) {
        margin: 0;
    }
`;

function Experience() {
    return experience.map(({ company, role, period, highlights }) => (
        <Job key={period}>
            <div>
                <Role>{role}</Role>
                <Meta>
                    {company}
                    <br />
                    {period}
                </Meta>
            </div>
            <Highlights>
                {highlights.map((text) => (
                    <li key={text}>{text}</li>
                ))}
            </Highlights>
        </Job>
    ));
}

export default Experience;
