import { useState } from "react";
import { AgendaWorkspace } from "./modules/agenda/AgendaWorkspace";
import { AppShell } from "./layout/AppShell";
import { ExecutiveDashboard } from "./modules/dashboard/ExecutiveDashboard";
import { ClientsWorkspace } from "./modules/clients/ClientsWorkspace";
import { FinanceWorkspace } from "./modules/finance/FinanceWorkspace";
import { LeadsBoard } from "./modules/leads/LeadsBoard";
import { OrdersWorkspace } from "./modules/orders/OrdersWorkspace";
import { ProductionWorkspace } from "./modules/production/ProductionWorkspace";
import { QuoteApprovalWorkspace } from "./modules/quotes/QuoteApprovalWorkspace";
import { TasksWorkspace } from "./modules/tasks/TasksWorkspace";

const screens = ["Dashboard", "Leads", "Clients", "Quotes", "Finance", "Orders", "Production", "Agenda", "Tasks"] as const;
type Screen = (typeof screens)[number];

export function App() {
  const [screen, setScreen] = useState<Screen>("Dashboard");

  return (
    <AppShell currentScreen={screen} screens={screens} onNavigate={(nextScreen) => setScreen(nextScreen as Screen)}>
      {screen === "Dashboard" && <ExecutiveDashboard onNavigate={(nextScreen) => setScreen(nextScreen)} />}
      {screen === "Leads" && <LeadsBoard />}
      {screen === "Clients" && <ClientsWorkspace />}
      {screen === "Quotes" && <QuoteApprovalWorkspace onNavigate={(nextScreen) => setScreen(nextScreen)} />}
      {screen === "Finance" && <FinanceWorkspace />}
      {screen === "Orders" && <OrdersWorkspace />}
      {screen === "Production" && <ProductionWorkspace />}
      {screen === "Agenda" && <AgendaWorkspace />}
      {screen === "Tasks" && <TasksWorkspace />}
    </AppShell>
  );
}
