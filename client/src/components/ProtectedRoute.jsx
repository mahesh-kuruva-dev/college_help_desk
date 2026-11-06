import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

function SessionStatus({ children }) {
  const { status, error, checkSession } = useAuth();

  if (status === "loading") {
    return (
      <main className="min-h-[60vh] p-10 text-center" role="status">
        Checking your session...
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="min-h-[60vh] p-10 text-center">
        <p role="alert">
          Unable to verify your session: {error.message}
        </p>
        <button
          type="button"
          onClick={() => void checkSession()}
          className="mt-4 rounded-lg bg-maroon px-4 py-2 text-white"
        >
          Try again
        </button>
      </main>
    );
  }

  return children;
}

export function ProtectedRoute({ children }) {
  const { status } = useAuth();

  return (
    <SessionStatus>
      {status === "authenticated" ? (
        children
      ) : (
        <Navigate to="/login" replace />
      )}
    </SessionStatus>
  );
}

export function PublicOnlyRoute({ children }) {
  const { status } = useAuth();

  return (
    <SessionStatus>
      {status === "authenticated" ? (
        <Navigate to="/" replace />
      ) : (
        children
      )}
    </SessionStatus>
  );
}
