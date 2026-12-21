import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRouter";

const Login = lazy(() => import("./pages/login"));
const Home = lazy(() => import("./pages/home"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="loading-auth">LOADING CYWORK</div>}>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}