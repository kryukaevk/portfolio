import './style.css';

export const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="header__wrapper">
                <h1 className="header__title">
                    <strong>
                        Hi, I'm <em>Kostya</em>
                    </strong>
                    <br />a frontend wizard crafting digital magic
                </h1>
                <div className="header__text">
                    <p>
                        fueled by curiosity and a love for building epic
                        experiences.
                    </p>
                </div>
                <div>
                    <a
                        className="font-semibold bg-yellow-300 p-2 rounded-lg hover:opacity-70 duration-300"
                        href="#!"
                        target="_blank"
                    >
                        resume
                    </a>
                </div>
            </div>
        </header>
    );
};
