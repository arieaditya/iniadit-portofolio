import React from 'react';
import {
    HeadingWrapCont,
    HeadingElements,
    Line,
    SocialCont,
    Social,
    Intro,
    Actions,
    Button,
} from './styles';
import { Container } from '../container';
import { HeadingMain } from '../../styles/';
import { links } from '../../data/profile';

function HeadingWrap() {
    return (
        <Container>
            <HeadingWrapCont>
                <HeadingElements>
                    <Line />
                    <SocialCont>
                        <a
                            title='LinkedIn'
                            target='_blank'
                            rel='noreferrer'
                            href={links.linkedin}
                            aria-label='LinkedIn'
                        >
                            <Social>
                                <svg
                                    className='linkedin'
                                    width='30'
                                    height='28'
                                    viewBox='0 0 24 24'
                                    fill='none'
                                    aria-hidden='true'
                                >
                                    <path
                                        d='M20.45 2H3.55A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.55 22h16.9A1.5 1.5 0 0 0 22 20.5v-17A1.5 1.5 0 0 0 20.45 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.65c0-1.1-.02-2.53-1.55-2.53-1.55 0-1.78 1.2-1.78 2.45V19h-3V9.5h2.88v1.3h.04c.4-.76 1.38-1.55 2.84-1.55 3.03 0 3.57 2 3.57 4.57V19Z'
                                        fill='#6f6f6f'
                                    />
                                </svg>
                            </Social>
                        </a>
                        <a
                            title='Instagram'
                            target='_blank'
                            rel='noreferrer'
                            href={links.instagram}
                            aria-label='Instagram'
                        >
                            <Social>
                                <svg
                                    className='insta'
                                    width='30'
                                    height='28'
                                    viewBox='0 0 30 28'
                                    fill='none'
                                    xmlns='http://www.w3.org/2000/svg'
                                >
                                    <path
                                        d='M14.9999 10.0947C12.8495 10.0947 11.0946 11.8496 11.0946 14C11.0946 16.1504 12.8495 17.9053 14.9999 17.9053C17.1503 17.9053 18.9052 16.1504 18.9052 14C18.9052 11.8496 17.1503 10.0947 14.9999 10.0947ZM26.7128 14C26.7128 12.3828 26.7274 10.7803 26.6366 9.16602C26.5458 7.29102 26.1181 5.62695 24.747 4.25586C23.3729 2.88184 21.7118 2.45703 19.8368 2.36621C18.2196 2.27539 16.6171 2.29004 15.0028 2.29004C13.3856 2.29004 11.7831 2.27539 10.1688 2.36621C8.29384 2.45703 6.62978 2.88477 5.25868 4.25586C3.88466 5.62988 3.45986 7.29102 3.36904 9.16602C3.27822 10.7832 3.29286 12.3857 3.29286 14C3.29286 15.6143 3.27822 17.2197 3.36904 18.834C3.45986 20.709 3.88759 22.373 5.25868 23.7441C6.63271 25.1182 8.29384 25.543 10.1688 25.6338C11.786 25.7246 13.3886 25.71 15.0028 25.71C16.62 25.71 18.2226 25.7246 19.8368 25.6338C21.7118 25.543 23.3759 25.1152 24.747 23.7441C26.121 22.3701 26.5458 20.709 26.6366 18.834C26.7304 17.2197 26.7128 15.6172 26.7128 14V14ZM14.9999 20.0088C11.6747 20.0088 8.99111 17.3252 8.99111 14C8.99111 10.6748 11.6747 7.99121 14.9999 7.99121C18.3251 7.99121 21.0087 10.6748 21.0087 14C21.0087 17.3252 18.3251 20.0088 14.9999 20.0088ZM21.2548 9.14844C20.4784 9.14844 19.8515 8.52149 19.8515 7.74512C19.8515 6.96875 20.4784 6.3418 21.2548 6.3418C22.0311 6.3418 22.6581 6.96875 22.6581 7.74512C22.6583 7.92947 22.6222 8.11206 22.5517 8.28242C22.4813 8.45278 22.3779 8.60757 22.2476 8.73793C22.1172 8.86829 21.9624 8.97165 21.7921 9.04209C21.6217 9.11253 21.4391 9.14867 21.2548 9.14844V9.14844Z'
                                        fill='#6f6f6f'
                                    />
                                </svg>
                            </Social>
                        </a>

                        <a
                            title='Github Repository'
                            target='_blank'
                            rel='noreferrer'
                            href={links.github}
                            aria-label='Github'
                        >
                            <Social>
                                <svg
                                    className='git'
                                    width='30'
                                    height='28'
                                    viewBox='0 0 30 28'
                                    fill='none'
                                    xmlns='http://www.w3.org/2000/svg'
                                >
                                    <path
                                        d='M14.9883 1.23535C7.74316 1.23242 1.875 7.09766 1.875 14.3369C1.875 20.0615 5.5459 24.9277 10.6582 26.7148C11.3467 26.8877 11.2412 26.3984 11.2412 26.0645V23.7939C7.26563 24.2598 7.10449 21.6289 6.83789 21.1895C6.29883 20.2695 5.02441 20.0352 5.40527 19.5957C6.31055 19.1299 7.2334 19.7129 8.30273 21.292C9.07617 22.4375 10.585 22.2441 11.3496 22.0537C11.5166 21.3652 11.874 20.75 12.3662 20.2725C8.24707 19.5342 6.53027 17.0205 6.53027 14.0322C6.53027 12.582 7.00781 11.249 7.94531 10.1738C7.34766 8.40137 8.00098 6.88379 8.08887 6.6582C9.79102 6.50586 11.5605 7.87696 11.6982 7.98535C12.665 7.72461 13.7695 7.58692 15.0059 7.58692C16.248 7.58692 17.3555 7.73047 18.3311 7.99414C18.6621 7.74219 20.3027 6.56445 21.8848 6.70801C21.9697 6.9336 22.6084 8.41602 22.0459 10.165C22.9951 11.2432 23.4785 12.5879 23.4785 14.041C23.4785 17.0352 21.75 19.5518 17.6191 20.2783C17.973 20.6263 18.2539 21.0413 18.4455 21.499C18.6372 21.9567 18.7357 22.4481 18.7354 22.9443V26.2402C18.7588 26.5039 18.7354 26.7647 19.1748 26.7647C24.3633 25.0156 28.0986 20.1143 28.0986 14.3398C28.0986 7.09766 22.2275 1.23535 14.9883 1.23535V1.23535Z'
                                        fill='#6f6f6f'
                                    />
                                </svg>
                            </Social>
                        </a>
                        <a
                            title='Twitter'
                            target='_blank'
                            rel='noreferrer'
                            href={links.twitter}
                            aria-label='Twitter'
                        >
                            <Social>
                               <svg 
                                    width='30'
                                    height='28'
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    className="twitter"
                                    fill='none'
                                >
                                    <path 
                                        d="M13.3174 10.7749L19.1457 4H17.7646L12.7039 9.88256L8.66193 4H4L10.1122 12.8955L4 20H5.38119L10.7254 13.7878L14.994 20H19.656L13.3171 10.7749H13.3174ZM11.4257 12.9738L10.8064 12.0881L5.87886 5.03974H8.00029L11.9769 10.728L12.5962 11.6137L17.7652 19.0075H15.6438L11.4257 12.9742V12.9738Z" 
                                        fill='#6f6f6f'
                                    >
                                    </path>
                                </svg>
                            </Social>
                        </a>
                    </SocialCont>
                </HeadingElements>
                <HeadingMain>
                    <span>Hi there, I’m Adit.</span>
                    <span>
                        Senior Full-Stack <span className='blue'>Engineer</span>,
                    </span>
                    <span>Frontend, ERP & Automation.</span>
                </HeadingMain>
                <Intro>
                    I build fast, well-tested web products, from the interface
                    to the services behind it.
                </Intro>
                <Actions>
                    <Button href='#work'>View work</Button>
                    <Button href={links.cv} download $outline>
                        Download CV
                    </Button>
                </Actions>
            </HeadingWrapCont>
        </Container>
    );
}

export default HeadingWrap;
