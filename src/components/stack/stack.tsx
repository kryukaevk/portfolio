import './style.css';

export const Stack: React.FC = () => {
    return (
        <main className="main">
            <div className="main__info">
                <h1 className="title">
                    <strong>Frontend</strong>
                </h1>
                <ul className="stack">
                    <li className="stack__item">JavaScript</li>
                    <li className="stack__item">TypeScript</li>
                    <li className="stack__item">ReactJS</li>
                    <li className="stack__item">Redux</li>
                    <li className="stack__item">HTML</li>
                    <li className="stack__item">CSS</li>
                    <li className="stack__item">NPM</li>
                    <li className="stack__item">BootStrap</li>
                    <li className="stack__item">TailwindCSS</li>
                    <li className="stack__item">StyledComponents</li>
                </ul>
                <h1 className="title">
                    <strong>Backend</strong>
                </h1>
                <ul className="stack">
                    <li className="stack__item">NodeJS</li>
                    <li className="stack__item">MongoDB</li>
                </ul>
            </div>
        </main>
    );
};
