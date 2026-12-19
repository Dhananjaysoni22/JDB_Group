import { Link } from "react-router-dom";
import { useModals } from "../../context/useModals";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

export function ProjectDossierModal() {
  const { selectedProject, closeProjectModal, openConsultModal } = useModals();

  if (!selectedProject) {
    return <Modal isOpen={false} onClose={closeProjectModal} />;
  }

  const fallbackSrc = `https://placehold.co/800x500/FDF2F2/9B1B1B?text=${encodeURIComponent(
    selectedProject.name,
  )}`;

  const handleInquire = () => {
    const { name, category } = selectedProject;
    closeProjectModal();
    openConsultModal(`Inquiry: ${name} (${category})`);
  };

  return (
    <Modal
      isOpen={Boolean(selectedProject)}
      onClose={closeProjectModal}
      maxWidthClass="max-w-xl"
    >
      <div className="relative h-60 bg-[#F4EFEA]">
        <img
          src={selectedProject.image}
          alt={selectedProject.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackSrc;
          }}
        />
        <button
          type="button"
          onClick={closeProjectModal}
          aria-label="Close Project Dossier"
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white text-black font-bold flex items-center justify-center shadow-md cursor-pointer hover:bg-[#FDF2F2]"
        >
          ✕
        </button>
        <Badge className="absolute bottom-3.5 left-4">
          {selectedProject.status}
        </Badge>
      </div>

      <div className="p-6 sm:p-8 space-y-4">
        <h3 className="theme-display text-3xl font-semibold">
          {selectedProject.name}
        </h3>
        <p className="text-sm theme-text-muted font-light leading-relaxed">
          {selectedProject.desc}
        </p>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t theme-border text-xs">
          <div>
            <span className="theme-text-muted block">Category</span>
            <strong>{selectedProject.category}</strong>
          </div>
          <div>
            <span className="theme-text-muted block">Location</span>
            <strong>{selectedProject.location}</strong>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <Button onClick={handleInquire} className="flex-1 py-3.5">
            Inquire About Similar Projects
          </Button>
          <Link
            to={`/projects/${selectedProject.id}`}
            onClick={closeProjectModal}
            className="px-5 py-3.5 theme-btn border theme-border text-xs font-semibold uppercase tracking-[0.14em] text-center hover:border-[#9B1B1B] hover:text-[#9B1B1B] transition-colors"
          >
            EXPLORE PROJECT →
          </Link>
        </div>
      </div>
    </Modal>
  );
}
