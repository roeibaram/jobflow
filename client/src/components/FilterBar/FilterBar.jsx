import { applicationSortOptions, statusFilterOptions } from '../../constants/options'
import './FilterBar.css'

export function FilterBar({
  searchQuery,
  sortMode,
  statusFilter,
  hasActiveView,
  viewMode,
  onClearFilters,
  onSearchChange,
  onSortChange,
  onStatusChange,
  onViewModeChange,
  resultCount
}) {
  const activeFilterLabels = [
    statusFilter !== 'All' ? `Status: ${statusFilter}` : null,
    searchQuery.trim() ? `Search: ${searchQuery.trim()}` : null,
    sortMode !== 'recent'
      ? `Sort: ${applicationSortOptions.find((option) => option.value === sortMode)?.label ?? sortMode}`
      : null
  ].filter(Boolean)

  return (
    <section className="filter-bar">
      <div className="filter-bar__top-row">
        <div>
          <h2 className="filter-bar__title">Application pipeline</h2>
          <p className="filter-bar__caption" role="status" aria-live="polite">
            {resultCount} role{resultCount === 1 ? '' : 's'} visible
          </p>
        </div>

        <div className="filter-bar__controls">
          <label className="filter-bar__search-field">
            <span className="filter-bar__control-label">Search</span>
            <input
              className="filter-bar__search-input"
              type="search"
              placeholder="Company, role, recruiter, outreach, link, notes"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </label>

          <label className="filter-bar__sort-field">
            <span className="filter-bar__control-label">Sort</span>
            <select className="filter-bar__sort-select" value={sortMode} onChange={(event) => onSortChange(event.target.value)}>
              {applicationSortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="filter-bar__view-toggle" role="group" aria-label="Application layout">
        <button
          aria-pressed={viewMode === 'list'}
          className={viewMode === 'list' ? 'filter-bar__view-button filter-bar__view-button--active' : 'filter-bar__view-button'}
          onClick={() => onViewModeChange('list')}
          type="button"
        >
          List
        </button>
        <button
          aria-pressed={viewMode === 'board'}
          className={viewMode === 'board' ? 'filter-bar__view-button filter-bar__view-button--active' : 'filter-bar__view-button'}
          onClick={() => onViewModeChange('board')}
          type="button"
        >
          Pipeline board
        </button>
      </div>

      <div className="filter-bar__chips" role="group" aria-label="Filter by status">
        {statusFilterOptions.map((status) => (
          <button
            key={status}
            type="button"
            className={`filter-bar__chip ${statusFilter === status ? 'filter-bar__chip--active' : ''}`}
            aria-pressed={statusFilter === status}
            onClick={() => onStatusChange(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {activeFilterLabels.length ? (
        <ul className="filter-bar__active-list" aria-label="Active pipeline filters">
          {activeFilterLabels.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      ) : null}

      {hasActiveView ? (
        <div className="filter-bar__actions">
          <p className="filter-bar__active-copy">Showing a customized view.</p>
          <button className="filter-bar__clear-button" type="button" onClick={onClearFilters}>
            Reset view
          </button>
        </div>
      ) : null}
    </section>
  )
}
