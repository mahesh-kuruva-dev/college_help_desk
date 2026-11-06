import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";
import toast from "react-hot-toast";
import { navLinks } from "../data/content.js";
import { useAuth } from "../contexts/AuthContext.jsx";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { status, user, logout, error, checkSession } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      setMenuOpen(false);

      toast.success("Logged out successfully.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error.message || "Logout failed.");
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function renderAuthLinks(mobile = false) {
    if (status === "loading") {
      return (
        <span className="text-sm text-gray-500">
          Loading...
        </span>
      );
    }

    if (status === "error") {
      return (
        <button
          type="button"
          onClick={() => void checkSession()}
          title={error.message}
          className={
            mobile
              ? "text-sm font-medium text-maroon"
              : "text-sm font-medium text-maroon hover:text-maroon-dark"
          }
        >
          Retry session check
        </button>
      );
    }

    if (status === "authenticated") {
      return (
        <>
          <Link
            to="/dashboard"
            onClick={closeMenu}
            className={
              mobile
                ? "block font-medium text-maroon"
                : "text-sm font-medium text-maroon"
            }
          >
            Hi, {user.name}
          </Link>

          <button
            onClick={handleLogout}
            className={
              mobile
                ? "rounded-lg bg-maroon px-4 py-2 text-sm text-white"
                : "rounded-lg bg-maroon px-4 py-2 text-sm text-white hover:bg-maroon-dark"
            }
          >
            Logout
          </button>
        </>
      );
    }

    return (
      <>
        <Link
          to="/login"
          onClick={closeMenu}
          className={
            mobile
              ? "font-medium text-maroon"
              : "text-sm font-medium text-maroon hover:text-maroon-dark"
          }
        >
          Login
        </Link>

        <Link
          to="/signup"
          onClick={closeMenu}
          className={
            mobile
              ? "rounded-lg bg-maroon px-4 py-2 text-sm text-white"
              : "rounded-lg bg-maroon px-4 py-2 text-sm text-white hover:bg-maroon-dark"
          }
        >
          Sign Up
        </Link>
      </>
    );
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={closeMenu}
        >
          <GraduationCap className="h-8 w-8 text-maroon" />
          <span className="font-heading text-xl font-bold text-maroon">
            EduReach
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-maroon"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {renderAuthLinks()}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="text-gray-700 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="space-y-3 border-t border-gray-100 bg-white px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="block text-gray-700 transition-colors hover:text-maroon"
            >
              {link.label}
            </a>
          ))}

          <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3">
            {renderAuthLinks(true)}
          </div>
        </div>
      )}
    </nav>
  );
}