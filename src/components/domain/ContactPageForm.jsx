import { useId, useRef, useState } from 'react';
import { siteConfig } from '../../data/siteConfig';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
};

export function ContactPageForm({
  eyebrow = 'How Can I Help You?',
  title = 'Contact Us',
  subtitle = 'Feel free to contact with us.',
  showTopics = true,
  initialTopic = null,
  borderedHeader = true,
  messageLabel = 'Comments / Questions',
  messagePlaceholder = 'Share your project vision, investment goals, or questions...',
  messageRows = 5,
  successTitle = 'Thank You for Reaching Out',
  successDescription = 'Your message has been received by the JDB Group advisory desk in Mansarovar, Jaipur. Our team will connect with you shortly with clarity and tailored guidance.',
  showResetButton = true,
}) {
  const [formState, setFormState] = useState(() => ({
    ...INITIAL_FORM,
    message: initialTopic ? `Inquiry regarding: ${initialTopic} — ` : '',
  }));
  const [selectedTopic, setSelectedTopic] = useState(initialTopic);
  const [submitted, setSubmitted] = useState(false);
  const messageInputRef = useRef(null);
  const fieldPrefix = useId();

  const handleFieldChange = (field) => (e) => {
    setFormState((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleTopicSelect = (topicValue) => {
    setSelectedTopic(topicValue);
    setFormState((prev) => {
      const trimmed = prev.message.trim();
      const shouldUpdate = !trimmed || trimmed.startsWith('Inquiry regarding:');
      return {
        ...prev,
        message: shouldUpdate ? `Inquiry regarding: ${topicValue} — ` : prev.message,
      };
    });
    messageInputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormState(INITIAL_FORM);
    setSelectedTopic(null);
    setSubmitted(false);
  };

  return (
    <div className="bg-white border border-[#E6DFD7] rounded-3xl p-7 sm:p-11 lg:p-12 shadow-xl">
      {borderedHeader ? (
        <div className="border-b border-[#E6DFD7] pb-6 mb-7">
          <div className="inline-flex items-center gap-2.5 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#9B1B1B]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9B1B1B]">
              {eyebrow}
            </span>
          </div>
          <h3 className="theme-display text-4xl sm:text-[2.75rem] leading-tight text-[#1A1615]">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm sm:text-[15px] text-[#574F4D] font-light mt-1.5">
              {subtitle}
            </p>
          )}
        </div>
      ) : (
        <div className="mb-7">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9B1B1B]">
            {eyebrow}
          </span>
          <h3 className="theme-display text-3xl sm:text-4xl text-[#1A1615] mt-1">
            {title}
          </h3>
        </div>
      )}

      {!submitted ? (
        <>
          {showTopics && (
            <div className="mb-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#574F4D] mb-2.5">
                Select Topic (Optional)
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.contactTopics.map((topic) => {
                  const isActive = selectedTopic === topic.value;
                  return (
                    <button
                      key={topic.value}
                      type="button"
                      onClick={() => handleTopicSelect(topic.value)}
                      className={`px-3.5 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#9B1B1B] text-white border-[#9B1B1B]'
                          : 'border-[#E6DFD7] bg-[#FBF9F6] text-[#574F4D] hover:border-[#9B1B1B] hover:text-[#9B1B1B]'
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`${fieldPrefix}-first-name`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] mb-1.5"
                >
                  First Name <span className="text-[#9B1B1B]">*</span>
                </label>
                <input
                  id={`${fieldPrefix}-first-name`}
                  type="text"
                  required
                  value={formState.firstName}
                  onChange={handleFieldChange('firstName')}
                  placeholder="First Name"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FBF9F6] border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B] transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor={`${fieldPrefix}-last-name`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] mb-1.5"
                >
                  Last Name <span className="text-[#9B1B1B]">*</span>
                </label>
                <input
                  id={`${fieldPrefix}-last-name`}
                  type="text"
                  required
                  value={formState.lastName}
                  onChange={handleFieldChange('lastName')}
                  placeholder="Last Name"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FBF9F6] border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`${fieldPrefix}-email`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] mb-1.5"
                >
                  Email Address <span className="text-[#9B1B1B]">*</span>
                </label>
                <input
                  id={`${fieldPrefix}-email`}
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleFieldChange('email')}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FBF9F6] border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B] transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor={`${fieldPrefix}-phone`}
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] mb-1.5"
                >
                  Phone Number <span className="text-[#9B1B1B]">*</span>
                </label>
                <input
                  id={`${fieldPrefix}-phone`}
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={handleFieldChange('phone')}
                  placeholder="+91 98290 XXXXX"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FBF9F6] border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${fieldPrefix}-message`}
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] mb-1.5"
              >
                {messageLabel}
              </label>
              <textarea
                id={`${fieldPrefix}-message`}
                ref={messageInputRef}
                rows={messageRows}
                value={formState.message}
                onChange={handleFieldChange('message')}
                placeholder={messagePlaceholder}
                className="w-full px-4 py-3.5 rounded-xl bg-[#FBF9F6] border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B] resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md transition-all cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </>
      ) : (
        <div className="py-10 px-6 text-center space-y-4 bg-[#FDF2F2] border border-[#9B1B1B]/25 rounded-2xl animate-reveal">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#9B1B1B] text-white flex items-center justify-center text-xl shadow-sm">
            ✓
          </div>
          <h4 className="theme-display text-3xl sm:text-4xl font-semibold text-[#9B1B1B]">
            {successTitle}
          </h4>
          <p className="text-sm text-[#574F4D] max-w-md mx-auto leading-relaxed">
            {successDescription}
          </p>
          {showResetButton && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#9B1B1B]/35 text-[#9B1B1B] hover:bg-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              Send Another Message
            </button>
          )}
        </div>
      )}
    </div>
  );
}
