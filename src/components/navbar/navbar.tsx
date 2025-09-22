import { useTheme } from '../../utils/theme-provider/useTheme';
import './style.css';
import { NavLink } from 'react-router-dom';

interface isActiveProp {
    isActive: boolean;
}

interface NavbarProps {
    worksRef: React.RefObject<HTMLElement | null>;
    contactsRef: React.RefObject<HTMLElement | null>;
}

const activeLink = 'nav-list__link nav-list__link--active';
const normalLink = 'nav-list__link';

export const Navbar: React.FC<NavbarProps> = ({ worksRef, contactsRef }) => {
    const { theme, toggleTheme } = useTheme();

    const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
        if (ref.current) {
            ref.current.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    };

    return (
        <nav className="fixed z-10 w-full top-0 nav">
            <div className="container">
                <div className="nav-row">
                    <NavLink
                        to="/"
                        className="logo"
                        onClick={() =>
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                        }
                    >
                        <strong>My portfolio</strong>
                    </NavLink>
                    <ul className="nav-list">
                        <li className="nav-list__item">
                            <NavLink
                                to="/"
                                className={({ isActive }: isActiveProp) =>
                                    isActive ? activeLink : normalLink
                                }
                                onClick={() =>
                                    window.scrollTo({
                                        top: 0,
                                        behavior: 'smooth',
                                    })
                                }
                            >
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-list__item">
                            <NavLink
                                to="/projects"
                                className={({ isActive }: isActiveProp) =>
                                    isActive ? activeLink : normalLink
                                }
                                onClick={() => scrollToSection(worksRef)}
                            >
                                Projects
                            </NavLink>
                        </li>
                        <li className="nav-list__item">
                            <NavLink
                                to="/contacts"
                                className={({ isActive }: isActiveProp) =>
                                    isActive ? activeLink : normalLink
                                }
                                onClick={() => scrollToSection(contactsRef)}
                            >
                                Contacts
                            </NavLink>
                        </li>
                    </ul>
                    <div className="switch" onClick={toggleTheme}>
                        <div className={`theme ${theme}`}></div>
                    </div>
                </div>
            </div>
        </nav>
    );
};
