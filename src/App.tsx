import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider as ReduxProvider } from "react-redux";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { usePermissions } from "@/hooks/usePermissions";
import { store } from "@/store";
import { AppLayout } from "@/components/layout/AppLayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Roles from "./pages/Roles";
import Platforms from "./pages/Platforms";
import Integrations from "./pages/Integrations";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import PerformanceEntry from "./pages/PerformanceEntry";
import TeamReports from "./pages/TeamReports";
import PlatformReports from "./pages/PlatformReports";
import ProjectReports from "./pages/ProjectReports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import type { ReactNode } from "react";

const queryClient = new QueryClient();

/** Route guard that checks permission before rendering */
const PermRoute = ({ permKey, children }: { permKey?: string; children: ReactNode }) => {
  const { canView, isSuperAdmin } = usePermissions();
  if (!permKey || isSuperAdmin) return <>{children}</>;
  if (!canView(permKey)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

const ProtectedRoutes = () => {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;

  return (
    <AppLayout>
      <Routes>
        <Route path="/dashboard" element={<PermRoute permKey="View_dashboard"><Dashboard /></PermRoute>} />
        <Route path="/users" element={<PermRoute permKey="View_users"><Users /></PermRoute>} />
        <Route path="/roles" element={<PermRoute permKey="View_roles"><Roles /></PermRoute>} />
        <Route path="/platforms" element={<PermRoute permKey="View_platforms"><Platforms /></PermRoute>} />
        <Route path="/integrations" element={<PermRoute permKey="View_platforms"><Integrations /></PermRoute>} />
        <Route path="/projects" element={<PermRoute permKey="View_projects"><Projects /></PermRoute>} />
        <Route path="/projects/:id" element={<PermRoute permKey="View_projects"><ProjectDetail /></PermRoute>} />
        <Route path="/performance" element={<PermRoute permKey="View_performance_entries"><PerformanceEntry /></PermRoute>} />
        <Route path="/reports/team" element={<PermRoute permKey="Team_spend_report"><TeamReports /></PermRoute>} />
        <Route path="/reports/platform" element={<PermRoute permKey="Platform_spend_report"><PlatformReports /></PermRoute>} />
        <Route path="/reports/project" element={<PermRoute permKey="Project_spend_report"><ProjectReports /></PermRoute>} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AppLayout>
  );
};

const AppRoutes = () => {
  const { isLoggedIn } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/*" element={<ProtectedRoutes />} />
    </Routes>
  );
};

const App = () => (
  <ReduxProvider store={store}>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </ReduxProvider>
);

export default App;
