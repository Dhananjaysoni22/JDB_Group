import { useMemo, useRef, useState } from "react";
import { useModals } from "../../context/useModals";
import { propertiesData } from "../../data/properties";
import { PropertyCard } from "../domain/PropertyCard";
import { PropertyFilterTabs } from "../domain/PropertyFilterTabs";
import { Container } from "../ui/Container";
import { Pagination } from "../ui/Pagination";
import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";

const DEFAULT_PAGE_SIZE = 8;

export function ProjectsSection({
  variant = "secondary",
  bordered = true,
  pageSize = DEFAULT_PAGE_SIZE,
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const { openProjectModal } = useModals();
  const sectionTopRef = useRef(null);

  const filteredProperties = useMemo(() => {
    if (activeFilter === "all") return propertiesData;
    return propertiesData.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProperties.length / pageSize),
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProperties = useMemo(() => {
    const startIndex = (safePage - 1) * pageSize;
    return filteredProperties.slice(startIndex, startIndex + pageSize);
  }, [filteredProperties, pageSize, safePage]);

  const handleFilterChange = (nextFilter) => {
    setActiveFilter(nextFilter);
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    sectionTopRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section
      id="projects"
      variant={variant}
      bordered={bordered}
      className="scroll-mt-20"
    >
      <div ref={sectionTopRef} className="scroll-mt-24">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
            <SectionHeader
              eyebrow="Proven Quality • JDA & RERA Approved"
              title="Sold & Featured"
              italicTitle="Properties"
              subtitle="Explore our 100% sold out track record alongside featured Jaipur developments. Click any property card to inspect its project details."
            />

            <PropertyFilterTabs
              activeFilter={activeFilter}
              onChange={handleFilterChange}
              items={propertiesData}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {paginatedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onInspect={openProjectModal}
              />
            ))}
          </div>

          <Pagination
            currentPage={safePage}
            totalItems={filteredProperties.length}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            itemLabel="Properties"
          />
        </Container>
      </div>
    </Section>
  );
}
