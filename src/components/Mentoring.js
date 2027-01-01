import React from 'react';
import styled from 'styled-components';
import { mentoring } from '../data/profile';

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 40px;
    margin-top: 40px;

    h3 {
        margin: 0;
        font-size: 20px;
        line-height: 1.4;
        letter-spacing: 0.02em;
    }

    p {
        margin: 8px 0 0 0;
        color: #696969;
        line-height: 1.75;
    }
`;

function Mentoring() {
    return (
        <Grid>
            {mentoring.map(({ title, period, text }) => (
                <article key={title}>
                    <h3>{title}</h3>
                    <p>{period}</p>
                    <p>{text}</p>
                </article>
            ))}
        </Grid>
    );
}

export default Mentoring;
