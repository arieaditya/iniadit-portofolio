import React from 'react';
import styled from 'styled-components';
import { Link, graphql } from 'gatsby';
import { StaticImage } from 'gatsby-plugin-image';
import '@fontsource-variable/mulish';
import mulishLatin from '@fontsource-variable/mulish/files/mulish-latin-wght-normal.woff2';
import '../index.css';
import Layout from '../components/layout';
import { breakpoints } from '../components/Media';
import Logo from '../components/Logo';
import Paragraph from '../components/Paragraph';
import HeadingWrap from '../components/HeadingWrap';
import Section from '../components/Section';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Mentoring from '../components/Mentoring';
import FullProjectRow from '../components/FullProjectRow';
import Footer from '../components/footer';
import Chat from '../components/chat';
import shareImage from '../images/LandingImage.jpg';

const HeroImage = styled.div`
    height: 300px;
    border-radius: 4px;
    overflow: hidden;

    .gatsby-image-wrapper {
        width: 100%;
        height: 100%;
    }

    @media (min-width: ${breakpoints.mobileMax}) {
        height: 400px;
    }
`;

const About = styled.div`
    display: grid;
    margin-top: 40px;

    ${Paragraph} {
        margin: 10px 0;
    }

    @media (min-width: ${breakpoints.mobileMax}) {
        grid-template-columns: 1fr 1fr;
        gap: 80px;
    }
`;

function Page() {
    return (
        <>
            <Layout>
                <Link title='Home - Arie Aditya Nugraha' to='/'>
                    <Logo />
                </Link>
                <HeadingWrap />
                <HeroImage>
                    <StaticImage
                        src='../images/LandingImage.jpg'
                        alt=''
                        layout='fullWidth'
                        breakpoints={[480, 750, 1080, 1440, 2026]}
                        sizes='(min-width: 1200px) 1200px, (min-width: 959px) 940px, 810px'
                        loading='eager'
                        fetchPriority='high'
                        placeholder='none'
                        backgroundColor='#a7a0e0'
                        objectPosition='right center'
                    />
                </HeroImage>
                <About id='about'>
                    <Paragraph>
                        I've spent 8+ years building for the web, mostly on the
                        frontend, with a focus on performance, design systems,
                        and testing. I care about the details between a
                        designer's intention and what the browser actually
                        renders.
                    </Paragraph>
                    <Paragraph>
                        These days I also work across the stack, building Go
                        services and ERP integrations behind the interfaces.
                        Outside of code, I mentor new developers and remain a
                        full time eater.
                    </Paragraph>
                </About>
                <Section id='experience' title='Experience'>
                    <Experience />
                </Section>
                <Section id='skills' title='My Skills'>
                    <Skills />
                </Section>
                <Section id='work' title='Selected Work'>
                    <FullProjectRow />
                </Section>
                <Section id='mentoring' title='Mentoring & Teaching'>
                    <Mentoring />
                </Section>
            </Layout>
            <Footer />
            <Chat />
        </>
    );
}

export default Page;

export function Head({ data }) {
    const { title, description, siteUrl } = data.site.siteMetadata;
    const url = `${siteUrl}/`;
    const image = `${siteUrl}${shareImage}`;

    return (
        <>
            <title>{title}</title>
            <meta name='description' content={description} />
            <link rel='canonical' href={url} />
            <link
                rel='preload'
                href={mulishLatin}
                as='font'
                type='font/woff2'
                crossOrigin='anonymous'
            />
            <meta property='og:type' content='website' />
            <meta property='og:url' content={url} />
            <meta property='og:title' content={title} />
            <meta property='og:description' content={description} />
            <meta property='og:image' content={image} />
            <meta name='twitter:card' content='summary_large_image' />
            <meta name='twitter:title' content={title} />
            <meta name='twitter:description' content={description} />
            <meta name='twitter:image' content={image} />
        </>
    );
}

export const query = graphql`
    query {
        site {
            siteMetadata {
                title
                description
                siteUrl
            }
        }
    }
`;
