import type { CSSProperties } from 'react';
import { LayoutGrid, ListTree, Search } from 'lucide-react';
import { CATEGORY_LIST } from '../data/events';
import type { CategoryFilter } from '../hooks/useEvents';
import type { CountdownEvent, ViewMode } from '../types/event';

interface FilterToolbarProps {
  readonly allEvents: readonly CountdownEvent[];
  readonly selectedCategory: CategoryFilter;
  readonly searchQuery: string;
  readonly viewMode: ViewMode;
  readonly onCategoryChange: (category: CategoryFilter) => void;
  readonly onSearchChange: (query: string) => void;
  readonly onViewModeChange: (mode: ViewMode) => void;
}

export function FilterToolbar({
  allEvents,
  selectedCategory,
  searchQuery,
  viewMode,
  onCategoryChange,
  onSearchChange,
  onViewModeChange,
}: FilterToolbarProps) {
  const countByCategory = (category: CategoryFilter) =>
    category === 'all'
      ? allEvents.length
      : allEvents.filter((item) => item.category === category).length;

  return (
    <div className="filter-toolbar">
      <div className="category-pills" role="tablist" aria-label="事件分类筛选">
        <button
          type="button"
          className={`pill-btn ${selectedCategory === 'all' ? 'is-active' : ''}`}
          onClick={() => onCategoryChange('all')}
        >
          全部观测
          <span className="pill-count">{countByCategory('all')}</span>
        </button>

        {CATEGORY_LIST.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`pill-btn ${selectedCategory === category.id ? 'is-active' : ''}`}
            style={{ '--pill-accent': category.accentHex } as CSSProperties}
            onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
            <span className="pill-count">{countByCategory(category.id)}</span>
          </button>
        ))}
      </div>

      <div className="toolbar-controls">
        <div className="search-box">
          <Search size={14} className="search-icon" />
          <input
            type="search"
            className="search-input"
            placeholder="搜索 OpenAI、周杰伦、CES..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="搜索活动"
          />
        </div>

        <div className="view-switcher" role="group" aria-label="视图切换">
          <button
            type="button"
            className={`view-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
            onClick={() => onViewModeChange('grid')}
          >
            <LayoutGrid size={14} />
            卡片
          </button>
          <button
            type="button"
            className={`view-btn ${viewMode === 'timeline' ? 'is-active' : ''}`}
            onClick={() => onViewModeChange('timeline')}
          >
            <ListTree size={14} />
            时间轴
          </button>
        </div>
      </div>
    </div>
  );
}
