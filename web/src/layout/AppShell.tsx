import type { ReactNode } from "react";

type AppShellProps = {
  currentScreen: string;
  screens: readonly string[];
  onNavigate: (screen: string) => void;
  children: ReactNode;
};

export function AppShell({ currentScreen, screens, onNavigate, children }: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">TT Home</p>
          <h1>Control Center</h1>
        </div>

        <nav className="nav-list">
          {screens.map((screen) => (
            <button
              key={screen}
              className={screen === currentScreen ? "nav-button active" : "nav-button"}
              onClick={() => onNavigate(screen)}
              type="button"
            >
              {screen}
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <p className="sidebar-card-label">Current focus</p>
          <strong>{"Quote -> Finance -> Order -> Production -> Installation"}</strong>
          <span>Keep the handoff visible from commercial through workshop and field execution.</span>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Workspace</p>
            <h2>{currentScreen}</h2>
          </div>
        </header>

        <section>{children}</section>
      </main>
    </div>
  );
}
