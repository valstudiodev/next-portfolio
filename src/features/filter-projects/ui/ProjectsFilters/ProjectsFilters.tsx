import { projectsData } from '@/widgets/ProjectsSection/model/projects.data';
import './projectsFilter.scss';
import { ProjectCategory } from '@/widgets/ProjectsSection/model/projects.types';

interface ProjectsFiltersProps {
  className?: string;
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

function ProjectsFilters({
  onCategoryChange,
  activeCategory,
  className = ''
}: ProjectsFiltersProps) {
  const projectsFilter = 'projects-filter'

  return (
    <nav className={`${projectsFilter} ${className}`}>
      <ul className={`${projectsFilter}__list`}>
        {projectsData.map((tab) => (
          <li
            key={tab.id}
            className={`${projectsFilter}__item  ${tab.id === activeCategory ? 'is-active' : ''}`}
          >
            <button
              type='button'
              aria-pressed={tab.id === activeCategory}
              onClick={() => onCategoryChange(tab.id)}
              className={`${projectsFilter}__button `}
            >
              {tab.icon && (
                <span
                  aria-hidden='true'
                  className={`${projectsFilter}__icon`}>
                  {tab.icon}
                </span>
              )}
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default ProjectsFilters;