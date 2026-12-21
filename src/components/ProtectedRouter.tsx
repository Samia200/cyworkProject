import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

export default function ProtectedRoute({
  children,
}: {
  children: ReactNode;
}) {
  const [loading, setLoading] = useState(!!supabase);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (!supabase) return;

    let active = true;
    let authChangeCount = 0;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      authChangeCount += 1;
      if (!active) return;
      setAuthenticated(!!session);
      setLoading(false);
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active || authChangeCount > 0) return;
      setAuthenticated(!error && !!data.session);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) return <div className="loading-auth">VERIFYING SESSION</div>;

  return authenticated
    ? children
    : <Navigate to="/login" replace />;
}