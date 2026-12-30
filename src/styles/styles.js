import styled, { keyframes } from 'styled-components';
import { breakpoints } from '../components/Media';
export const QUERIES = {
    medium: `min-width: 1092px`,
    small: `min-width: 552px`,
    maxWidth: `1500px`
};

export const Paragraph = styled.p`
    margin: 50px 0;
    color: #696969;
    width: 100%;
    font-style: normal;
    font-weight: normal;
    font-size: 16px;
    line-height: 184.69%;
    letter-spacing: 0.03em;

    a {
        border-bottom: 2px solid transparent;
        transition: 0.3s;

        :hover {
            border-bottom: 2px solid black;
        }
    }
`;

export const Float = keyframes`
  from {
    transform: translateY(30px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

export const HeadingMain = styled.h1`
    font-weight: 700;
    font-size: 5.8vw;
    line-height: 129.69%;
    letter-spacing: 0.03em;
    margin-bottom: 0;
    margin-left: 0px;

    @media (min-width: ${breakpoints.mobileMax}) {
        font-size: 60px;
        margin-bottom: 0;
        margin-left: 50px;
    }

    .blue {
        color: #1f7a8c;
    }

    > span {
        display: block;
    }

`;

export const HeadingSec = styled(HeadingMain)`
    font-size: 33px;

    @media (min-width: ${breakpoints.mobileMax}) {
        font-size: 40px;
    }
`;
