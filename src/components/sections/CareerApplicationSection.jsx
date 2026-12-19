import { useId, useState } from 'react';
import { openRolesData } from '../../data/careersData';
import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';

const INITIAL_APPLICATION = {
  fullName: '',
  email: '',
  phone: '',
  role: openRolesData[0]?.title || 'General / Future Openings',
  experience: '',
  portfolioUrl: '',
  coverNote: '',
  resumeName: '',
};

export function CareerApplicationSection({ initialRole }) {
  const [formState, setFormState] = useState(() => ({
    ...INITIAL_APPLICATION,
    role: initialRole || INITIAL_APPLICATION.role,
  }));
  const [submitted, setSubmitted] = useState(false);
  const fieldPrefix = useId();

  const handleFieldChange = (field) => (e) => {
    setFormState((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setFormState((prev) => ({
      ...prev,
      resumeName: file ? file.name : '',
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormState(INITIAL_APPLICATION);
    setSubmitted(false);
  };

  return (
    <Section
      id="career-application"
      variant="secondary"
      bordered={false}
      ariaLabelledby="career-application-heading"
    >
      <Container>
        <div className="rounded-[1.75rem] overflow-hidden border border-[#E6DFD7] shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          {/* Left Vermilion Talent & HR Desk Card */}
          <div className="lg:col-span-5 bg-[#9B1B1B] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-rose-200">
                Talent &amp; People Desk
              </span>

              <h2
                id="career-application-heading"
                className="theme-display font-medium text-4xl sm:text-[2.85rem] leading-[1.08] mt-3"
              >
                Apply to Join
                <br />
                <span className="italic font-normal text-rose-200">
                  JDB Group
                </span>
              </h2>

              <p className="text-sm sm:text-[15px] leading-[1.78] text-white/85 font-light mt-5 max-w-sm">
                Even if your exact specialty isn’t listed above, share your profile
                and portfolio with our Jaipur leadership team—we are always eager
                to meet driven real estate professionals.
              </p>
            </div>

            <div className="space-y-4 text-sm text-white/95 border-t border-white/20 pt-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-200">
                  Recruitment Desk
                </p>
                <a
                  href={siteConfig.emailHref}
                  className="hover:underline font-medium mt-0.5 inline-block"
                >
                  {siteConfig.email}
                </a>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-200">
                  Hiring Office
                </p>
                <p className="font-light text-white/90 mt-0.5">
                  {siteConfig.corporateAddress}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-rose-200">
                  Direct HR Line
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="hover:underline font-medium mt-0.5 inline-block"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Right Candidate Application Form */}
          <div className="lg:col-span-7 bg-[#FBF9F6] p-8 sm:p-10 lg:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 px-4 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/25 text-[#9B1B1B] flex items-center justify-center text-2xl font-bold">
                  ✓
                </div>
                <h3 className="theme-display text-3xl sm:text-4xl font-semibold text-[#1A1615]">
                  Application Received
                </h3>
                <p className="text-sm sm:text-base text-[#574F4D] font-light max-w-md leading-relaxed">
                  Thank you, <strong className="text-[#1A1615] font-medium">{formState.fullName}</strong>.
                  Your application for{' '}
                  <strong className="text-[#9B1B1B] font-medium">{formState.role}</strong>{' '}
                  has been recorded for our Jaipur hiring desk.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 px-6 py-2.5 rounded-full border border-[#9B1B1B] text-[#9B1B1B] hover:bg-[#9B1B1B] hover:text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-[#E6DFD7] pb-4 mb-6">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#9B1B1B]">
                    Candidate Dossier
                  </span>
                  <h3 className="theme-display text-3xl font-semibold text-[#1A1615] mt-1">
                    Submit Your Application
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${fieldPrefix}-name`}
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id={`${fieldPrefix}-name`}
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={handleFieldChange('fullName')}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${fieldPrefix}-phone`}
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id={`${fieldPrefix}-phone`}
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={handleFieldChange('phone')}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${fieldPrefix}-email`}
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id={`${fieldPrefix}-email`}
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleFieldChange('email')}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${fieldPrefix}-exp`}
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                    >
                      Total Experience *
                    </label>
                    <input
                      id={`${fieldPrefix}-exp`}
                      type="text"
                      required
                      value={formState.experience}
                      onChange={handleFieldChange('experience')}
                      placeholder="e.g. 3 Years in Real Estate"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${fieldPrefix}-role`}
                    className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                  >
                    Position Applying For *
                  </label>
                  <select
                    id={`${fieldPrefix}-role`}
                    value={formState.role}
                    onChange={handleFieldChange('role')}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B]"
                  >
                    {openRolesData.map((role) => (
                      <option key={role.id} value={role.title}>
                        {role.title}
                      </option>
                    ))}
                    <option value="General / Future Openings">
                      General / Future Openings
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor={`${fieldPrefix}-resume`}
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                    >
                      Attach Resume / CV (PDF or DOCX)
                    </label>
                    <label
                      htmlFor={`${fieldPrefix}-resume`}
                      className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white border border-dashed border-[#9B1B1B]/45 text-xs text-[#574F4D] cursor-pointer hover:bg-[#FDF2F2]/60 transition-colors"
                    >
                      <span className="truncate">
                        {formState.resumeName || 'Choose Resume File...'}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FDF2F2] text-[#9B1B1B] font-semibold shrink-0">
                        Browse
                      </span>
                    </label>
                    <input
                      id={`${fieldPrefix}-resume`}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${fieldPrefix}-linkedin`}
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                    >
                      LinkedIn / Portfolio Link
                    </label>
                    <input
                      id={`${fieldPrefix}-linkedin`}
                      type="url"
                      value={formState.portfolioUrl}
                      onChange={handleFieldChange('portfolioUrl')}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`${fieldPrefix}-note`}
                    className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#574F4D] mb-1.5"
                  >
                    Why JDB Group? / Brief Introduction
                  </label>
                  <textarea
                    id={`${fieldPrefix}-note`}
                    rows={3}
                    value={formState.coverNote}
                    onChange={handleFieldChange('coverNote')}
                    placeholder="Tell us about your key achievements, Jaipur micro-market experience, or current notice period..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6DFD7] text-sm text-[#1A1615] focus:outline-none focus:border-[#9B1B1B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white text-xs font-semibold uppercase tracking-[0.18em] shadow-md transition-colors cursor-pointer"
                >
                  Submit Application →
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
