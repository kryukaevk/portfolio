import { Header, Stack, Footer, Navbar, Works } from './components';
import { useRef } from 'react';

export const AppContent: React.FC = () => {
    const worksRef = useRef<HTMLElement | null>(null);
    const contactsRef = useRef<HTMLElement | null>(null);

    return (
        <>
            <Navbar worksRef={worksRef} contactsRef={contactsRef} />
            <Header />
            <Stack />
            <Works ref={worksRef} />
            <Footer ref={contactsRef} />
        </>
    );
};
