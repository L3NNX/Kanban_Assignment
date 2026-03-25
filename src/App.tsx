import { useStore } from './store/useStore';
import { KanbanView } from './components/KanbanView';
import { ListView } from './components/ListView';
import { TimelineView } from './components/TimelineView';
import { FilterBar } from './components/FilterBar';
import { CollaborationBar } from './components/CollaborationBar';
import { useUrlSync } from './hooks/useUrlSync';
import { useCollaboration } from './hooks/useCollaboration';
import { LayoutGrid, List, Calendar } from 'lucide-react';
import { ViewType } from './types';
import { motion } from 'framer-motion';

function App() {
  const { currentView, setView } = useStore();

  useUrlSync();
  useCollaboration();

  const views: { type: ViewType; label: string; icon: typeof LayoutGrid }[] = [
    { type: 'kanban', label: 'Kanban', icon: LayoutGrid },
    { type: 'list', label: 'List', icon: List },
    { type: 'timeline', label: 'Timeline', icon: Calendar },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <h1 className="text-4xl md:text-5xl font-display tracking-tight text-foreground">
              Project <span className="gradient-text">Tracker</span>
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Manage your tasks with clarity and confidence
            </p>
          </motion.div>
        </div>
      </header>

      <CollaborationBar />

      <div className="bg-card border-b border-border px-6 py-4 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {views.map(({ type, label, icon: Icon }) => {
              const isActive = currentView === type;
              return (
                <button
                  key={type}
                  onClick={() => setView(type)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] text-[var(--accent-foreground)] shadow-accent'
                      : 'bg-muted text-foreground hover:bg-muted-foreground/10 hover:shadow-sm'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <FilterBar />

      <main className=" mx-auto px-6 py-8 md:py-12">
        <motion.div
          key={currentView}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          {currentView === 'kanban' && <KanbanView />}
          {currentView === 'list' && <ListView />}
          {currentView === 'timeline' && <TimelineView />}
        </motion.div>
      </main>
    </div>
  );
}

export default App;
