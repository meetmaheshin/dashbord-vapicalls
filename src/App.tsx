import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Transactions from "./pages/Transactions/Transactions";
import Profile from "./pages/Profile/Profile";
import PaymentSuccess from "./pages/PaymentSuccess/PaymentSuccess";
import PaymentFailure from "./pages/PaymentFailure/PaymentFailure";
import NotLoggedIn from "./pages/NotLoggedIn/NotLoggedIn";
import { UserProvider, useUser } from "./contexts/UserContext";
import { QUERY_PARAMS } from "./config/api";

/**
 * Component to handle query parameter extraction on app launch
 */
const QueryParamHandler = () => {
  const location = useLocation();
  const { setUserPhone } = useUser();

  useEffect(() => {
    // Check for query parameter on mount and route changes
    const searchParams = new URLSearchParams(location.search);
    const userPhoneParam = searchParams.get(QUERY_PARAMS.USER_PHONE);

    if (userPhoneParam) {
      // Store in localStorage and state
      setUserPhone(userPhoneParam);

      // Optional: Remove query param from URL after storing
      // This keeps the URL clean
      if (window.history.replaceState) {
        const newSearchParams = new URLSearchParams(location.search);
        newSearchParams.delete(QUERY_PARAMS.USER_PHONE);
        const newUrl = `${location.pathname}${
          newSearchParams.toString() ? `?${newSearchParams.toString()}` : ""
        }`;
        window.history.replaceState({}, "", newUrl);
      }
    }
  }, [location.search, setUserPhone]);

  return null;
};

/**
 * Protected Route Component
 * Redirects to NotLoggedIn page if userPhone is not present or unauthorized (401)
 */
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { userPhone, isUnauthorized } = useUser();

  if (!userPhone || isUnauthorized) {
    return <NotLoggedIn />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <UserProvider>
      <Router>
        <QueryParamHandler />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/transactions"
            element={
              <ProtectedRoute>
                <Layout>
                  <Transactions />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment-success"
            element={
              <ProtectedRoute>
                <Layout>
                  <PaymentSuccess />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment-failure"
            element={
              <ProtectedRoute>
                <Layout>
                  <PaymentFailure />
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
      <Toaster
        position="top-right"
        richColors
        visibleToasts={1}
        expand={false}
      />
    </UserProvider>
  );
}

export default App;
