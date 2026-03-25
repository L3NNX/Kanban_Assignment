import { cn } from '../../lib/utils';

interface SectionLabelProps {
  children: string;
  showDot?: boolean;
  pulsing?: boolean;
  className?: string;
}

export function SectionLabel({ children, showDot = true, pulsing = false, className }: SectionLabelProps) {
  return (
    <div className={cn(
      'inline-flex items-center gap-3 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/5 px-5 py-2',
      className
    )}>
      {showDot && (
        <span className={cn(
          'h-2 w-2 rounded-full bg-[var(--accent)]',
          pulsing && 'animate-pulse-dot'
        )} />
      )}
      <span className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--accent)]">
        {children}
      </span>
    </div>
  );
}
