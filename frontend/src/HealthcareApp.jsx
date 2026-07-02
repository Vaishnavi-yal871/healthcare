import { useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/DashboardPage";

export default function HealthcareApp() {
  const { user, loading } = useAuth();
  const [mode, setMode] = React.useState("login");

  if (loading) return <h2>Loading...</h2>;

  if (!user) {
    return mode === "login" ? (
      <LoginPage onLoginSuccess={() => setMode("signup")} />
    ) : (
      <SignupPage onSignupSuccess={() => setMode("login")} />
    );
  }

  return <Dashboard />;
}