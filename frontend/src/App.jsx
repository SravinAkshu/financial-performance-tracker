import { FinanceProvider } from "./context/FinanceContext";
import Dashboard from "./pages/Dashboard";
import "./index.css";

export default function App() {
  return (
    <FinanceProvider>
      <Dashboard />
    </FinanceProvider>
  );
}
