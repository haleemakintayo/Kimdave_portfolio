import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/work/ProjectCard';
import { CategoryFilter } from '../components/work/CategoryFilter';
import { SeoHead } from '../components/seo/SeoHead';
import { buildWorkJsonLd } from '../data/seoSchema';

export const WorkPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const publishedProjects = useMemo(() => projects.filter((p) => p.published), []);

  const { categories, counts } = useMemo(() => {
    const cats = new Set<string>();
    const countMap: Record<string, number> = { All: publishedProjects.length };

    publishedProjects.forEach((p) => {
      cats.add(p.category);
      countMap[p.category] = (countMap[p.category] || 0) + 1;
    });

    return {
      categories: Array.from(cats),
      counts: countMap,
    };
  }, [publishedProjects]);

  const rawCategory = searchParams.get('category');
  const selectedCategory =
    rawCategory && categories.includes(rawCategory) ? rawCategory : 'All';

  const handleSelectCategory = (category: string) => {
    if (category === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return publishedProjects;
    return publishedProjects.filter((p) => p.category === selectedCategory);
  }, [publishedProjects, selectedCategory]);

  return (
    <>
      <SeoHead
        title="Selected Work — Weddings, Convocations & Events | Kim Dave Photography"
        description="Explore curated photography series by Kim Dave (Ayinde David Oluwatimileyin): Nigerian traditional weddings, OOU 35th Convocation, naming ceremonies, live worship concerts, and editorial stories across Lagos and Ogun State."
        path="/work"
        jsonLd={buildWorkJsonLd(publishedProjects)}
      />

      <header className="page-hero surface-dark">
        <div className="container">
          <div className="page-hero-inner">
            <h1 className="page-hero-title">
              Selected <em>Work</em>
            </h1>
            <p className="page-hero-lead">
              A curated archive of traditional weddings, university convocations, intimate family milestones, live worship nights, and bridal styling studies across Lagos and Ogun State.
            </p>
          </div>
        </div>
      </header>

      <section className="editorial-section surface-ivory" aria-label="Portfolio archive">
        <div className="container">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            counts={counts}
          />

          <div className="sr-only" aria-live="polite">
            Showing {filteredProjects.length} projects for category {selectedCategory}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="archive-grid">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  indexLabel={String(index + 1).padStart(2, '0')}
                  featuredSpan={selectedCategory === 'All' && index === 0}
                />
              ))}
            </div>
          ) : (
            <div className="archive-empty">
              <p>No stories found in this category.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => handleSelectCategory('All')}
              >
                Show All Stories
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
