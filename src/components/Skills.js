import React from 'react';
import styled from 'styled-components';
import { skills } from '../data/profile';

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 40px;
    margin-top: 40px;
`;

const Group = styled.h3`
    margin: 0 0 16px 0;
    font-size: 20px;
    letter-spacing: 0.02em;
`;

const List = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0;
    color: #4a4a4a;
    line-height: 2;

    li::before {
        content: '';
        display: inline-block;
        width: 8px;
        height: 8px;
        margin-right: 12px;
        border: 2px solid #b4e0e8;
        border-radius: 50%;
    }
`;

function Skills() {
    return (
        <Grid>
            {skills.map(({ group, items }) => (
                <div key={group}>
                    <Group>{group}</Group>
                    <List>
                        {items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </List>
                </div>
            ))}
        </Grid>
    );
}

export default Skills;
