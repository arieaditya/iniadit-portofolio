import styled from 'styled-components';
import { breakpoints } from '../components/Media';

const Heading = styled.h2`
    width: 100%;
    margin: 0;
    font-weight: 700;
    font-size: 33px;
    line-height: 129.69%;
    letter-spacing: 0.03em;

    @media (min-width: ${breakpoints.mobileMax}) {
        font-size: 40px;
    }
`;

export default Heading;
