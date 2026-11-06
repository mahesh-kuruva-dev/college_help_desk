
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      toast.success("Logged out successfully.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error.message || "Logout failed.");
    }
  }

  return (
    <main className="min-h-[80vh] bg-cream px-4 py-12">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow">
        <p className="text-sm font-semibold uppercase tracking-wider text-maroon">
          EduReach Student Portal
        </p>
        <h1 className="mt-3 text-3xl font-bold">
          Welcome, {user.name}!
        </h1>
        <p className="mt-3 text-gray-600">
          You are signed in as {user.email}.
        </p>

        <div className="mt-8 rounded-xl bg-cream p-5">
          <h2 className="text-xl font-semibold text-maroon">Your account</h2>
          <p className="mt-2 text-gray-600">
            Your account is ready. Admission tracking and saved courses can be
            added here in the next phase.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="rounded-lg border border-maroon px-5 py-3 text-maroon"
          >
            Back to Home
          </Link>
          <button
            onClick={handleLogout}
            className="rounded-lg bg-maroon px-5 py-3 text-white hover:bg-maroon-dark"
          >
            Logout
          </button>
        </div>
      </section>
    </main>
  );
}
