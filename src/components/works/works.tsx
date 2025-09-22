import { PROJECTS_MOCK } from './dates';
import { ModalWindow } from './modalWindow/modalWindow';
import './style.css';

import { forwardRef, useState } from 'react';

export const Works = forwardRef<HTMLElement>((_, ref) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<string | null>(null);

    const openModal = (projectId: string) => {
        setSelectedProject(projectId);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedProject(null);
    };

    return (
        <main ref={ref} className="works__main">
            <div className="works__container">
                <h1 className="works__title">My Works</h1>
                <p className="works__text">
                    Here are some of my projects that showcase my skills and
                    experience in web development. Feel free to explore and
                    reach out if you have any questions or opportunities!
                </p>
                <ul className="works__list">
                    {PROJECTS_MOCK.map((project) => {
                        return (
                            <li key={project.id} className="works__items">
                                <span
                                    className="works__items cursor-pointer"
                                    title={project.title}
                                    onClick={() => {
                                        openModal(project.id);
                                    }}
                                >
                                    <img
                                        src={project.img}
                                        alt={project.title}
                                    />
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
            {isModalOpen && selectedProject && (
                <ModalWindow
                    closeModal={closeModal}
                    selectedProject={selectedProject}
                />
            )}
        </main>
    );
});
