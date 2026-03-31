import { useEffect, Suspense, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Shield, UserCircle, LogOut, Download } from "lucide-react";

// Dashboards
import {
  HospitalDashboard,
  AdminDashboard,
  RegistrarDashboard,
} from "./features/dashboard";
import { CitizenPortal } from "./features/citizen";

// Landing sections
import Hero from "./sections/Hero";
import BlockchainCube from "./sections/BlockchainCube";
import DashboardPreview from "./sections/DashboardPreview";
import Features from "./sections/Features";
import HowItWorks from "./sections/HowItWorks";
import RoleAccess from "./sections/RoleAccess";
import Security from "./sections/Security";
import Network from "./sections/Network";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

import { siteConfig } from "./config";
import type { UserRole, Session } from "./types";

gsap.registerPlugin(ScrollTrigger);

// React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

const PageLoader = () => (
  <div className="min-h-screen bg-void-black flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-3 border-neon-cyan border-t-transparent rounded-full animate-spin" />
      <span className="text-white/50 font-mono-custom text-sm">Loading...</span>
    </div>
  </div>
);

// Session Management
const getStoredSession = (): Session | null => {
  const stored = localStorage.getItem("jeevanchain_session");
  return stored ? JSON.parse(stored) : null;
};

const setStoredSession = (session: Session) => {
  localStorage.setItem("jeevanchain_session", JSON.stringify(session));
};

const clearStoredSession = () => {
  localStorage.removeItem("jeevanchain_session");
};

// Role Selection Modal/Component
const RoleSelection: React.FC = () => {
  const navigate = useNavigate();
  const [showHospitalForm, setShowHospitalForm] = useState(false);
  const [hospitalName, setHospitalName] = useState("");

  const selectRole = (role: UserRole) => {
    if (role === "hospital" && !showHospitalForm) {
      setShowHospitalForm(true);
      return;
    }

    const session: Session = {
      role,
      hospitalName: role === "hospital" ? hospitalName : undefined,
      hospitalId: role === "hospital" ? `hosp-${Date.now()}` : undefined,
    };
    setStoredSession(session);
    const navigationMap = {
      hospital: "/hospital/dashboard",
      admin: "/admin/dashboard",
      registrar: "/registrar/dashboard",
    };
    navigate(navigationMap[role]);
  };

  return (
    <div className="min-h-screen bg-void-black flex items-center justify-center p-4">
      <div className="node-grid absolute inset-0 opacity-30" />
      <div className="grain-overlay absolute inset-0" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-6xl relative z-10"
      >
        <div className="p-8 md:p-12">
          <div className="text-center mb-12">
            <h1 className="font-display text-3xl md:text-4xl text-white mb-4">
              Select Access Role
            </h1>
            <p className="text-text-secondary">
              Choose your role to access the system. No login required.
            </p>
          </div>

          {!showHospitalForm ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Hospital Option */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => selectRole("hospital")}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/50 transition-all text-left group h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-neon-cyan/10 flex items-center justify-center mb-4 group-hover:bg-neon-cyan/20 transition-colors">
                  <Building2 className="w-7 h-7 text-neon-cyan" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">
                  Hospital
                </h3>
                <p className="text-text-secondary text-sm">
                  Submit birth and death registrations. Track application
                  status.
                </p>
              </motion.button>

              {/* Registrar Option */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => selectRole("registrar")}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/50 transition-all text-left group h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-neon-cyan/10 flex items-center justify-center mb-4 group-hover:bg-neon-cyan/20 transition-colors">
                  <Shield className="w-7 h-7 text-neon-cyan" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">
                  Registrar
                </h3>
                <p className="text-text-secondary text-sm">
                  Review and approve registrations. Manage submissions.
                </p>
              </motion.button>

              {/* Central Registry Authority Option */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => selectRole("admin")}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/50 transition-all text-left group h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-neon-blue/10 flex items-center justify-center mb-4 group-hover:bg-neon-blue/20 transition-colors">
                  <Shield className="w-7 h-7 text-neon-blue" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">
                  Central Registry Authority
                </h3>
                <p className="text-text-secondary text-sm">
                  Manage multi-city records. Generate unique IDs. Ensure
                  compliance.
                </p>
              </motion.button>

              {/* Public Portal / Citizen Option */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/verify")}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/50 transition-all text-left group h-full"
              >
                <div className="w-14 h-14 rounded-xl bg-neon-cyan/10 flex items-center justify-center mb-4 group-hover:bg-neon-cyan/20 transition-colors">
                  <Download className="w-7 h-7 text-neon-cyan" />
                </div>
                <h3 className="font-display text-lg text-white mb-2">
                  Public Portal
                </h3>
                <p className="text-text-secondary text-sm">
                  Verify records. Download certificates. Check status.
                </p>
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <button
                onClick={() => setShowHospitalForm(false)}
                className="text-white/50 hover:text-white text-sm flex items-center gap-2"
              >
                ← Back to role selection
              </button>

              <div>
                <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                  Hospital Name *
                </label>
                <input
                  type="text"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  placeholder="Enter hospital name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
                />
              </div>

              <button
                onClick={() => hospitalName.trim() && selectRole("hospital")}
                disabled={!hospitalName.trim()}
                className="w-full py-4 bg-neon-cyan text-void-black rounded-full font-medium hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue as Hospital
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// Protected Route Component (simplified - no auth)
const ProtectedRoute: React.FC<{
  allowedRoles: UserRole[];
  children: React.ReactNode;
}> = ({ allowedRoles, children }) => {
  const session = getStoredSession();
  const navigate = useNavigate();

  useEffect(() => {
    if (!session || !allowedRoles.includes(session.role)) {
      navigate("/select-role");
    }
  }, [session, allowedRoles, navigate]);

  if (!session || !allowedRoles.includes(session.role)) {
    return null;
  }

  return <>{children}</>;
};

// Dashboard Layout with logout
const DashboardLayout: React.FC<{
  children: React.ReactNode;
  title: string;
}> = ({ children, title }) => {
  const session = getStoredSession();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearStoredSession();
    navigate("/select-role");
  };

  return (
    <div className="min-h-screen bg-void-black">
      <div className="node-grid fixed inset-0 opacity-20" />
      <div className="grain-overlay fixed inset-0 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-void-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="font-display text-xl text-white">{title}</h1>
              {session?.hospitalName && (
                <span className="text-white/50 text-sm">
                  | {session.hospitalName}
                </span>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Switch Role</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

// Landing Page Component
const LandingPage = () => {
  return (
    <main className="relative w-full min-h-screen bg-void-black overflow-x-hidden">
      <div className="node-grid" />
      <div className="grain-overlay" />

      <Hero />
      <BlockchainCube />
      <DashboardPreview />
      <Features />
      <HowItWorks />
      <RoleAccess />
      <Security />
      <Network />
      <CTA />
      <Footer />
    </main>
  );
};

function App() {
  useEffect(() => {
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }

    const setupScrollSnap = () => {
      setTimeout(() => {
        const pinned = ScrollTrigger.getAll()
          .filter((st) => st.vars.pin)
          .sort((a, b) => a.start - b.start);

        const maxScroll = ScrollTrigger.maxScroll(window);

        if (!maxScroll || pinned.length === 0) return;

        const pinnedRanges = pinned.map((st) => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center:
            (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }));

        ScrollTrigger.create({
          snap: {
            snapTo: (value: number) => {
              const inPinned = pinnedRanges.some(
                (r) => value >= r.start - 0.02 && value <= r.end + 0.02,
              );

              if (!inPinned) return value;

              const target = pinnedRanges.reduce(
                (closest, r) =>
                  Math.abs(r.center - value) < Math.abs(closest - value)
                    ? r.center
                    : closest,
                pinnedRanges[0]?.center ?? 0,
              );

              return target;
            },
            duration: { min: 0.15, max: 0.35 },
            delay: 0,
            ease: "power2.out",
          },
        });
      }, 100);
    };

    setupScrollSnap();

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/select-role" element={<RoleSelection />} />

            {/* Citizen Portal (Public) */}
            <Route path="/verify" element={<CitizenPortal />} />
            <Route
              path="/download"
              element={<CitizenPortal defaultTab="download" />}
            />

            {/* Hospital Routes */}
            <Route
              path="/hospital/dashboard"
              element={
                <ProtectedRoute allowedRoles={["hospital"]}>
                  <DashboardLayout title="Hospital Dashboard">
                    <HospitalDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Registrar Routes */}
            <Route
              path="/registrar/dashboard"
              element={
                <ProtectedRoute allowedRoles={["registrar"]}>
                  <DashboardLayout title="Registrar - Approvals">
                    <RegistrarDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <DashboardLayout title="Central Registry Authority">
                    <AdminDashboard />
                  </DashboardLayout>
                </ProtectedRoute>
              }
            />

            {/* Legacy redirects */}
            <Route
              path="/signin"
              element={<Navigate to="/select-role" replace />}
            />
            <Route
              path="/signup"
              element={<Navigate to="/select-role" replace />}
            />
            <Route
              path="/citizen/dashboard"
              element={<Navigate to="/verify" replace />}
            />

            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
