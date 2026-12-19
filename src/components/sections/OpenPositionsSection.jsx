import { useState } from 'react';
import { openRolesData } from '../../data/careersData';
import { Container } from '../ui/Container';
import { Section } from '../ui/Section';
import { SectionHeader } from '../ui/SectionHeader';

const DEPARTMENTS = [
  'All',
  'Sales & Advisory',
  'Marketing & Digital',
  'Operations & CRM',
  'Research & Land',
];

export function OpenPositionsSection({ onApplyRole }) {
  const [selectedDept, setSelectedDept] = useState('All');
  const [expandedRoleId, setExpandedRoleId] = useState(openRolesData[0]?.id ?? null);

  const filteredRoles =
    selectedDept === 'All'
      ? openRolesData
      : openRolesData.filter((role) => role.department === selectedDept);

  const getCount = (dept) =>
    dept === 'All'
      ? openRolesData.length
      : openRolesData.filter((role) => role.department === dept).length;

  return (
    <Section id="open-positions" variant="primary" ariaLabelledby="open-positions-heading">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            id="open-positions-heading"
            eyebrow="Current Openings"
            title="Positions We"
            italicTitle="Are Hiring For"
          />

          {/* Dynamic Department Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter open roles by department"
          >
            {DEPARTMENTS.map((dept) => {
              const isActive = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#9B1B1B] text-white shadow-sm'
                      : 'bg-white border border-[#E6DFD7] text-[#574F4D] hover:border-[#9B1B1B] hover:text-[#9B1B1B]'
                  }`}
                >
                  {dept} ({getCount(dept)})
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Expandable Role Rows */}
        <div className="space-y-4">
          {filteredRoles.map((role) => {
            const isExpanded = expandedRoleId === role.id;

            return (
              <article
                key={role.id}
                className={`bg-white rounded-2xl border transition-all duration-300 ${
                  isExpanded
                    ? 'border-[#9B1B1B]/45 shadow-lg'
                    : 'border-[#E6DFD7] hover:border-[#9B1B1B]/35'
                }`}
              >
                <div className="p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="space-y-2.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#FDF2F2] text-[#9B1B1B] text-[10.5px] font-bold uppercase tracking-[0.14em]">
                        {role.department}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#FBF9F6] border border-[#E6DFD7] text-[#574F4D] text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                        {role.type}
                      </span>
                      <span className="text-xs font-medium text-[#574F4D]">
                        · Experience: {role.experience}
                      </span>
                    </div>

                    <h3 className="theme-display text-2xl sm:text-[1.9rem] font-semibold text-[#1A1615] leading-snug">
                      {role.title}
                    </h3>

                    <p className="text-sm theme-text-muted font-light leading-relaxed max-w-3xl">
                      {role.summary}
                    </p>

                    <p className="text-xs font-medium text-[#574F4D] pt-0.5">
                      Location: <span className="text-[#1A1615]">{role.location}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedRoleId(isExpanded ? null : role.id)
                      }
                      className="px-5 py-2.5 rounded-full border border-[#E6DFD7] hover:border-[#9B1B1B] text-xs font-semibold uppercase tracking-[0.14em] text-[#1A1615] hover:text-[#9B1B1B] transition-colors cursor-pointer"
                    >
                      {isExpanded ? 'Hide Details' : 'Role Details'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onApplyRole(role.title)}
                      className="px-6 py-2.5 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white text-xs font-semibold uppercase tracking-[0.14em] shadow-sm transition-colors cursor-pointer"
                    >
                      Apply Now →
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-6 sm:px-7 pb-7 pt-5 border-t border-[#E6DFD7]/75 bg-[#FBF9F6]/60 rounded-b-2xl grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9B1B1B] mb-3">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-2 text-sm text-[#574F4D] font-light leading-relaxed">
                        {role.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9B1B1B] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9B1B1B] mb-3">
                        Preferred Qualifications
                      </h4>
                      <ul className="space-y-2 text-sm text-[#574F4D] font-light leading-relaxed">
                        {role.requirements.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9B1B1B] mt-2 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
