import { Task, CollaboratorPresence } from '../types';
import { Avatar } from './Avatar';
import { PriorityBadge } from './PriorityBadge';
import { formatDueDate, isOverdue } from '../utils/dateUtils';
import { users } from '../data/seedData';
import { Eye } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  collaborators: CollaboratorPresence[];
  isDragging?: boolean;
  isPlaceholder?: boolean;
}

export function TaskCard({ task, collaborators, isDragging, isPlaceholder }: TaskCardProps) {
  const taskCollaborators = collaborators.filter((c) => c.taskId === task.id);
  const assigneeUser = users.find((u) => u.name === task.assignee);
  const overdue = isOverdue(task.dueDate);

  if (isPlaceholder) {
    return (
      <div className="bg-accent/5 border-2 border-dashed border-accent/30 rounded-xl p-4 mb-3">
        <div className="h-20"></div>
      </div>
    );
  }

  return (
    <div
      className={`group bg-card border border-border rounded-xl p-4 mb-3 cursor-grab active:cursor-grabbing transition-all duration-300 hover:shadow-xl hover:bg-gradient-to-br hover:from-accent/[0.02] hover:to-transparent ${
        isDragging ? 'opacity-50 shadow-lg' : 'shadow-md'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground flex-1 pr-2 leading-tight">
          {task.title}
        </h3>
        <PriorityBadge priority={task.priority} />
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          {assigneeUser && <Avatar name={task.assignee} color={assigneeUser.color} size="sm" />}
          {taskCollaborators.length > 0 && (
            <div className="flex -space-x-2">
              {taskCollaborators.slice(0, 2).map((collab) => (
                <div
                  key={collab.userId}
                  className="w-6 h-6 rounded-full border-2 border-card flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-110 bg-gradient-to-br from-accent to-accent-secondary"
                  title={`${collab.userName} is viewing`}
                >
                  <Eye className="w-3 h-3 text-white" />
                </div>
              ))}
              {taskCollaborators.length > 2 && (
                <div className="w-6 h-6 rounded-full border-2 border-card bg-muted-foreground flex items-center justify-center text-xs font-medium text-white">
                  +{taskCollaborators.length - 2}
                </div>
              )}
            </div>
          )}
        </div>

        <span
          className={`text-xs font-medium ${
            overdue ? 'text-red-600' : 'text-muted-foreground'
          }`}
        >
          {formatDueDate(task.dueDate)}
        </span>
      </div>
    </div>
  );
}
