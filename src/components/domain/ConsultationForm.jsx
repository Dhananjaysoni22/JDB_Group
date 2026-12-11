import { useId, useState } from 'react';

const INQUIRY_TYPES = [
  'Developer Advisory',
  'Book Site Visit',
  'Upcoming Projects',
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  message: '',
};

export function ConsultationForm({ defaultInquiryType = INQUIRY_TYPES[0] }) {
  const [inquiryType, setInquiryType] = useState(defaultInquiryType);
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const fieldId = useId();

  const handleChange = (field) => (e) => {
    setFormState((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormState(INITIAL_FORM);
    setInquiryType(defaultInquiryType);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        className="p-8 bg-white border border-[#9B1B1B]/25 text-center space-y-3 animate-reveal"
        style={{ borderRadius: 'var(--radius-card)' }}
      >
        <div className="w-12 h-12 mx-auto rounded-full bg-[#9B1B1B] text-white flex items-center justify-center text-lg shadow-sm">
          ✓
        </div>
        <p className="theme-display text-3xl font-semibold text-[#9B1B1B]">
          Inquiry Confirmed
        </p>
        <p className="text-xs uppercase tracking-[0.16em] text-[#574F4D] font-semibold">
          {inquiryType}
        </p>
        <p className="text-sm text-[#574F4D] font-light max-w-md mx-auto leading-relaxed">
          Thank you. Our Jaipur advisory team will reach out shortly on your phone or
          email.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9B1B1B] underline cursor-pointer"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Inquiry Type Pills */}
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#574F4D] mb-3">
          Select Inquiry Type
        </p>
        <div
          role="radiogroup"
          aria-label="Select Inquiry Type"
          className="flex flex-wrap gap-2.5"
        >
          {INQUIRY_TYPES.map((type) => {
            const isSelected = inquiryType === type;
            return (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setInquiryType(type)}
                className={`px-4 py-2 rounded-full border text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#9B1B1B] text-white border-[#9B1B1B] shadow-xs'
                    : 'bg-white text-[#574F4D] border-[#E6DFD7] hover:border-[#9B1B1B] hover:text-[#9B1B1B]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 1: Full Name & Phone Number */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor={`${fieldId}-full-name`}
            className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
          >
            Full Name <span className="text-[#9B1B1B]">*</span>
          </label>
          <input
            id={`${fieldId}-full-name`}
            type="text"
            required
            value={formState.fullName}
            onChange={handleChange('fullName')}
            placeholder="Rajeshwar Singh"
            className="w-full py-2.5 bg-transparent border-b border-[#E6DFD7] text-sm text-[#1A1615] placeholder:text-[#9E9591] focus:outline-none focus:border-[#9B1B1B] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`${fieldId}-phone`}
            className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
          >
            Phone Number <span className="text-[#9B1B1B]">*</span>
          </label>
          <input
            id={`${fieldId}-phone`}
            type="tel"
            required
            value={formState.phone}
            onChange={handleChange('phone')}
            placeholder="+91 98290 XXXXX"
            className="w-full py-2.5 bg-transparent border-b border-[#E6DFD7] text-sm text-[#1A1615] placeholder:text-[#9E9591] focus:outline-none focus:border-[#9B1B1B] transition-colors"
          />
        </div>
      </div>

      {/* Row 2: Email Address */}
      <div>
        <label
          htmlFor={`${fieldId}-email`}
          className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
        >
          Email Address <span className="text-[#9B1B1B]">*</span>
        </label>
        <input
          id={`${fieldId}-email`}
          type="email"
          required
          value={formState.email}
          onChange={handleChange('email')}
          placeholder="name@company.com"
          className="w-full py-2.5 bg-transparent border-b border-[#E6DFD7] text-sm text-[#1A1615] placeholder:text-[#9E9591] focus:outline-none focus:border-[#9B1B1B] transition-colors"
        />
      </div>

      {/* Row 3: Project Brief / Message */}
      <div>
        <label
          htmlFor={`${fieldId}-message`}
          className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
        >
          Project Brief / Message
        </label>
        <textarea
          id={`${fieldId}-message`}
          rows={3}
          value={formState.message}
          onChange={handleChange('message')}
          placeholder="Tell us about your site, timeline, or property preference..."
          className="w-full py-2.5 bg-transparent border-b border-[#E6DFD7] text-sm text-[#1A1615] placeholder:text-[#9E9591] focus:outline-none focus:border-[#9B1B1B] resize-none transition-colors"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md transition-all cursor-pointer"
        >
          <span>Send Inquiry</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
