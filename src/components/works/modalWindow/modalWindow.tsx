import { CloseIcon } from '../../icons/closeIcon';
import { PROJECTS_MOCK } from '../dates';
import './style.css';

interface ModalWindowProps {
    selectedProject: string | null;
    closeModal: () => void;
}

export const ModalWindow: React.FC<ModalWindowProps> = ({
    selectedProject,
    closeModal,
}) => {
    const project = PROJECTS_MOCK.find((p) => p.id === selectedProject);

    return (
        <div className="modal" onClick={closeModal}>
            <div
                className="modal__content"
                onClick={(e) => e.stopPropagation()}
            >
                <span className="modal__close" onClick={closeModal}>
                    <CloseIcon />
                </span>
                {project && (
                    <div className="modal__image">
                        <img src={project.img} alt={project.title} />
                    </div>
                )}
                <h2 className="modal__title">{project?.title}</h2>
                <p className="modal__description">{project?.description}</p>
                <div className="modal_buttons">
                    <div className="font-bold bg-gray-300 p-2 rounded-lg hover:scale-105 transition-transform">
                        <a href="#!" target="_blank">
                            VIEW PROJECT
                        </a>
                    </div>

                    <div className="font-bold bg-gray-300 p-2 rounded-lg hover:scale-105 transition-transform">
                        <a href="#!" target="_blank">
                            GITHUB
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
