import { useStore } from '../store/useStore';
import { MultiSelect } from './MultiSelect';
import { Button } from './ui/Button';
import { X, Filter } from 'lucide-react';
import { users } from '../data/seedData';
import { Status, Priority } from '../types';

const statusOptions: Status[] = ['To Do', 'In Progress', 'In Review', 'Done'];
const priorityOptions: Priority[] = ['Critical', 'High', 'Medium', 'Low'];
const assigneeOptions = users.map((u) => u.name);

export function FilterBar() {
  const { filters, setFilters, clearFilters } = useStore();

  const hasActiveFilters =
    filters.status.length > 0 ||
    filters.priority.length > 0 ||
    filters.assignee.length > 0 ||
    filters.dueDateFrom ||
    filters.dueDateTo;

  return (
    <div className="bg-muted border-b border-border px-6 py-5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground mr-2">
            <Filter className="w-4 h-4 text-accent" />
            <span>Filters:</span>
          </div>

          <MultiSelect
            label="Status"
            options={statusOptions}
            selected={filters.status}
            onChange={(status) => setFilters({ status })}
          />

          <MultiSelect
            label="Priority"
            options={priorityOptions}
            selected={filters.priority}
            onChange={(priority) => setFilters({ priority })}
          />

          <MultiSelect
            label="Assignee"
            options={assigneeOptions}
            selected={filters.assignee}
            onChange={(assignee) => setFilters({ assignee })}
          />

          <div className="flex items-center gap-2">
            <input
              type="date"
              value={filters.dueDateFrom}
              onChange={(e) => setFilters({ dueDateFrom: e.target.value })}
              className="h-10 px-3 py-2 border border-border bg-card rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all"
              placeholder="From"
            />
            <span className="text-muted-foreground text-sm">to</span>
            <input
              type="date"
              value={filters.dueDateTo}
              onChange={(e) => setFilters({ dueDateTo: e.target.value })}
              className="h-10 px-3 py-2 border border-border bg-card rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all"
              placeholder="To"
            />
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:shadow-sm"
            >
              <X className="w-4 h-4" />
              Clear all
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
