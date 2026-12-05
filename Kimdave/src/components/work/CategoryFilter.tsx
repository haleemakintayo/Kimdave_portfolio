import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  counts: Record<string, number>;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <div className="filter-bar" role="toolbar" aria-label="Filter projects by category">
      <button
        type="button"
        className={`filter-tab ${selectedCategory === 'All' ? 'filter-tab--active' : ''}`}
        onClick={() => onSelectCategory('All')}
        aria-pressed={selectedCategory === 'All'}
      >
        <span>All</span>
        <span className="filter-count tabular-nums">{counts['All'] || 0}</span>
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          className={`filter-tab ${selectedCategory === cat ? 'filter-tab--active' : ''}`}
          onClick={() => onSelectCategory(cat)}
          aria-pressed={selectedCategory === cat}
        >
          <span>{cat}</span>
          <span className="filter-count tabular-nums">{counts[cat] || 0}</span>
        </button>
      ))}
    </div>
  );
};
