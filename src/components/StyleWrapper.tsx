import { ReactNode } from 'react';

interface StyleWrapperProps {
  children: ReactNode;
}

export function StyleWrapper({ children }: StyleWrapperProps) {
  return (
    <>
      <style>{`
        :root {
          --background: #FAFAFA;
          --foreground: #0F172A;
          --muted: #F1F5F9;
          --muted-foreground: #64748B;
          --accent: #0052FF;
          --accent-secondary: #4D7CFF;
          --accent-foreground: #FFFFFF;
          --border: #E2E8F0;
          --card: #FFFFFF;
          --ring: #0052FF;
        }

        @import url('https://fonts.googleapis.com/css2?family=Calistoga&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        body {
          font-family: 'Inter', system-ui, sans-serif;
          background-color: var(--background);
          color: var(--foreground);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        @keyframes pulse-dot {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.3);
            opacity: 0.7;
          }
        }

        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 4s ease-in-out infinite;
        }

        .animate-pulse-dot {
          animation: pulse-dot 2s ease-in-out infinite;
        }

        .animate-rotate-slow {
          animation: rotate-slow 60s linear infinite;
        }

        .gradient-text {
          background: linear-gradient(to right, var(--accent), var(--accent-secondary));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .dot-pattern {
          background-image: radial-gradient(circle, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 32px 32px;
        }

        .font-display {
          font-family: 'Calistoga', Georgia, serif;
        }

        .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }
      `}</style>
      {children}
    </>
  );
}
