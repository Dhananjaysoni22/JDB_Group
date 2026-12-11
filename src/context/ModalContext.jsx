import { useCallback, useState } from 'react';
import { ModalContext } from './useModals';

export function ModalProvider({ children }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [consultModal, setConsultModal] = useState({
    isOpen: false,
    subject: 'Strategic Real Estate Consultation',
  });

  const openProjectModal = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const openConsultModal = useCallback(
    (subject = 'Strategic Real Estate Consultation') => {
      setConsultModal({ isOpen: true, subject });
    },
    []
  );

  const closeConsultModal = useCallback(() => {
    setConsultModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <ModalContext.Provider
      value={{
        selectedProject,
        openProjectModal,
        closeProjectModal,
        consultModal,
        openConsultModal,
        closeConsultModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}
