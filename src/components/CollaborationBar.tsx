import { useStore } from '../store/useStore';
import { Avatar } from './Avatar';
import { SectionLabel } from './ui/SectionLabel';
import { Users } from 'lucide-react';

export function CollaborationBar() {
  const { collaborators } = useStore();

  const uniqueUsers = Array.from(
    new Map(collaborators.map((c) => [c.userId, c])).values()
  );

  if (uniqueUsers.length === 0) {
    return null;
  }

  return (
    <div className="relative bg-foreground text-background border-b border-border/10 dot-pattern overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <SectionLabel showDot pulsing>
              Live Now
            </SectionLabel>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {uniqueUsers.slice(0, 3).map((user) => (
                  <div
                    key={user.userId}
                    className="relative transition-transform hover:scale-110"
                    title={user.userName}
                  >
                    <Avatar name={user.userName} color={user.color} size="sm" />
                    <div
                      className="absolute bottom-0 right-0 w-2 h-2 bg-accent border-2 border-foreground rounded-full animate-pulse-dot"
                      title="Active"
                    />
                  </div>
                ))}
                {uniqueUsers.length > 3 && (
                  <div className="w-6 h-6 rounded-full bg-muted-foreground flex items-center justify-center text-xs font-medium text-background border-2 border-foreground">
                    +{uniqueUsers.length - 3}
                  </div>
                )}
              </div>
              <span className="text-sm text-background/90">
                {uniqueUsers.length} {uniqueUsers.length === 1 ? 'person is' : 'people are'} viewing
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-background/70">
            <Users className="w-4 h-4" />
            <span>Real-time collaboration</span>
          </div>
        </div>
      </div>
    </div>
  );
}
