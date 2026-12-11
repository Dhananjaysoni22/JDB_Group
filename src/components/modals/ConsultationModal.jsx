import { useState } from 'react';
import { useModals } from '../../context/useModals';
import { Modal } from '../ui/Modal';

function ConsultationModalBody({ subject }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setPhone('');
  };

  if (submitted) {
    return (
      <div className="py-6 text-center space-y-2 animate-reveal">
        <p className="theme-display text-2xl font-semibold theme-accent-text">
          Consultation Scheduled
        </p>
        <p className="text-xs theme-text-muted">
          Our Jaipur advisor will call you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <input
        type="text"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full Name *"
        className="w-full px-4 py-3 theme-btn theme-bg-secondary border theme-border text-sm focus:outline-none focus:border-[#9B1B1B]"
      />
      <input
        type="tel"
        required
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone Number (+91) *"
        className="w-full px-4 py-3 theme-btn theme-bg-secondary border theme-border text-sm focus:outline-none focus:border-[#9B1B1B]"
      />
      <input
        type="text"
        readOnly
        value={subject}
        className="w-full px-4 py-3 theme-btn theme-bg-tint border theme-accent-border text-xs font-semibold theme-accent-text focus:outline-none"
      />
      <button
        type="submit"
        className="w-full py-3.5 theme-btn theme-accent-bg text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
      >
        Request Call Back
      </button>
    </form>
  );
}

export function ConsultationModal() {
  const { consultModal, closeConsultModal } = useModals();

  return (
    <Modal
      isOpen={consultModal.isOpen}
      onClose={closeConsultModal}
      maxWidthClass="max-w-md"
      className="p-6 sm:p-8"
    >
      <button
        type="button"
        onClick={closeConsultModal}
        aria-label="Close Consultation Modal"
        className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full theme-bg-secondary flex items-center justify-center text-xs font-bold cursor-pointer hover:bg-[#FDF2F2]"
      >
        ✕
      </button>

      <span className="text-[10px] font-bold uppercase tracking-[0.2em] theme-accent-text">
        JDB Group Advisory
      </span>
      <h3 className="theme-display text-3xl font-semibold mt-1 mb-4">
        Book Consultation
      </h3>

      {consultModal.isOpen && (
        <ConsultationModalBody
          key={consultModal.subject}
          subject={consultModal.subject}
        />
      )}
    </Modal>
  );
}
