import './style.css';
import mail from '../../assets/icon/mail.svg';
import tg from '../../assets/icon/tg.svg';
import git from '../../assets/icon/github.svg';
import { forwardRef } from 'react';

export const Footer = forwardRef<HTMLElement>((_, ref) => {
    return (
        <footer ref={ref} className="footer">
            <div className="footer__wrapper">
                <ul className="social">
                    <li className="social__item">
                        <a
                            rel="noopener"
                            title="mail"
                            href="mailto:kryukaevk@inbox.ru"
                            target="_blank"
                        >
                            <img src={mail} alt="Link" />
                        </a>
                    </li>
                    <li className="social__item">
                        <a
                            rel="noopener"
                            title="tg"
                            href="https://t.me/KryukaevKostya"
                            target="_blank"
                        >
                            <img src={tg} alt="Link" />
                        </a>
                    </li>
                    <li className="social__item">
                        <a
                            rel="noopener"
                            title="git"
                            href="https://github.com/kryukaevk"
                            target="_blank"
                        >
                            <img src={git} alt="Link" />
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
});
