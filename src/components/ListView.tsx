import { useState, useRef, useEffect, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { Status } from '../types';
import { formatDueDate, isOverdue } from '../utils/dateUtils';
import { PriorityBadge } from './PriorityBadge';
import { Avatar } from './Avatar';
import { users } from '../data/seedData';
import { ChevronUp, ChevronDown } from 'lucide-react';

const ROW_HEIGHT = 73;
const BUFFER_ROWS = 5;

type SortColumn = 'title' | 'priority' | 'dueDate';

export function ListView() {
  const {
    getFilteredTasks,
    updateTaskStatus,
    sortBy,
    setSortBy,
    sortDirection,
    clearFilters,
  } = useStore();

  const tasks = getFilteredTasks();

  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(600);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateViewportHeight = () => {
      if (containerRef.current) {
        setViewportHeight(containerRef.current.clientHeight);
      }
    };

    updateViewportHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateViewportHeight();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('resize', updateViewportHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateViewportHeight);
    };
  }, []);

  useEffect(() => {
    const maxScrollTop = Math.max(0, tasks.length * ROW_HEIGHT - viewportHeight);
    if (scrollTop > maxScrollTop) {
      setScrollTop(maxScrollTop);
      if (containerRef.current) {
        containerRef.current.scrollTop = maxScrollTop;
      }
    }
  }, [tasks.length, scrollTop, viewportHeight]);

  const { startIndex, endIndex, visibleTasks, topSpacerHeight, bottomSpacerHeight } = useMemo(() => {
    const visibleRowCount = Math.ceil(viewportHeight / ROW_HEIGHT);
    const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER_ROWS);
    const end = Math.min(tasks.length, start + visibleRowCount + BUFFER_ROWS * 2);

    return {
      startIndex: start,
      endIndex: end,
      visibleTasks: tasks.slice(start, end),
      topSpacerHeight: start * ROW_HEIGHT,
      bottomSpacerHeight: Math.max(0, (tasks.length - end) * ROW_HEIGHT),
    };
  }, [tasks, scrollTop, viewportHeight]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const handleStatusChange = (taskId: string, newStatus: Status) => {
    updateTaskStatus(taskId, newStatus);
  };

  const SortIcon = ({ column }: { column: SortColumn }) => {
    if (sortBy !== column) {
      return <ChevronUp className="w-4 h-4 text-gray-300" />;
    }

    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4 text-blue-600" />
    ) : (
      <ChevronDown className="w-4 h-4 text-blue-600" />
    );
  };

  if (tasks.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 text-gray-400">
        <div className="text-center">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-lg font-medium text-gray-600">No tasks found</p>
          <p className="text-sm mt-2">Try adjusting your filters</p>
          <button
            onClick={clearFilters}
            className="mt-4 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            Clear filters
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="overflow-auto"
        style={{ height: 'calc(100vh - 300px)' }}
      >
        <table className="w-full table-fixed border-collapse">
          <colgroup>
            <col className="w-[32%]" />
            <col className="w-[20%]" />
            <col className="w-[14%]" />
            <col className="w-[16%]" />
            <col className="w-[18%]" />
          </colgroup>

          <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => setSortBy('title')}
              >
                <div className="flex items-center gap-2">
                  Task
                  <SortIcon column="title" />
                </div>
              </th>

              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Assignee
              </th>

              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => setSortBy('priority')}
              >
                <div className="flex items-center gap-2">
                  Priority
                  <SortIcon column="priority" />
                </div>
              </th>

              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>

              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => setSortBy('dueDate')}
              >
                <div className="flex items-center gap-2">
                  Due Date
                  <SortIcon column="dueDate" />
                </div>
              </th>
            </tr>
          </thead>

          <tbody className="bg-white">
            {topSpacerHeight > 0 && (
              <tr style={{ height: `${topSpacerHeight}px` }}>
                <td colSpan={5} className="p-0 border-0" />
              </tr>
            )}

            {visibleTasks.map((task) => {
              const assigneeUser = users.find((u) => u.name === task.assignee);
              const overdue = isOverdue(task.dueDate);

              return (
                <tr
                  key={task.id}
                  className="hover:bg-gray-50 border-b border-gray-200"
                  style={{ height: `${ROW_HEIGHT}px` }}
                >
                  <td className="px-6 py-4 align-middle">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {task.title}
                    </div>
                  </td>

                  <td className="px-6 py-4 align-middle">
                    <div className="flex items-center gap-2 min-w-0">
                      {assigneeUser && (
                        <Avatar name={task.assignee} color={assigneeUser.color} size="sm" />
                      )}
                      <span className="text-sm text-gray-700 truncate">{task.assignee}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4 align-middle">
                    <PriorityBadge priority={task.priority} />
                  </td>

                  <td className="px-6 py-4 align-middle">
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value as Status)}
                      className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="In Review">In Review</option>
                      <option value="Done">Done</option>
                    </select>
                  </td>

                  <td className="px-6 py-4 align-middle">
                    <span
                      className={`text-sm ${
                        overdue ? 'text-red-600 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {formatDueDate(task.dueDate)}
                    </span>
                  </td>
                </tr>
              );
            })}

            {bottomSpacerHeight > 0 && (
              <tr style={{ height: `${bottomSpacerHeight}px` }}>
                <td colSpan={5} className="p-0 border-0" />
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-gray-200 bg-gray-50 px-6 py-3 text-sm text-gray-600">
        Showing {startIndex + 1}-{Math.max(startIndex, endIndex)} of {tasks.length} tasks
      </div>
    </div>
  );
}