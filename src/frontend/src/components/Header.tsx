import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu, User, X } from "lucide-react";
import { useState } from "react";
import { useAuthContext } from "../context/AuthContext";
import { LoginModal } from "./LoginModal";

export function Header() {
  const { isLoggedIn, clearAuth } = useAuthContext();
  const [loginOpen, setLoginOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    clearAuth();
    navigate({ to: "/" });
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" data-ocid="nav.link">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-xl">
              Turf<span className="text-primary">Time</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="nav.home.link"
            >
              Find Turfs
            </Link>
            <Link
              to="/bookings"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="nav.bookings.link"
            >
              My Bookings
            </Link>
            <Link
              to="/profile"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              data-ocid="nav.profile.link"
            >
              Profile
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            {isLoggedIn ? (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate({ to: "/profile" })}
                  data-ocid="nav.profile.button"
                >
                  <User className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  data-ocid="nav.logout.button"
                >
                  <LogOut className="h-4 w-4 mr-1" /> Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLoginOpen(true)}
                  data-ocid="nav.login.button"
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary-dark text-white"
                  onClick={() => setLoginOpen(true)}
                  data-ocid="nav.signup.button"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-border bg-white px-4 py-3 space-y-3">
            <Link
              to="/"
              className="block text-sm font-medium"
              onClick={() => setMenuOpen(false)}
              data-ocid="mobile.nav.home.link"
            >
              Find Turfs
            </Link>
            <Link
              to="/bookings"
              className="block text-sm font-medium"
              onClick={() => setMenuOpen(false)}
              data-ocid="mobile.nav.bookings.link"
            >
              My Bookings
            </Link>
            <Link
              to="/profile"
              className="block text-sm font-medium"
              onClick={() => setMenuOpen(false)}
              data-ocid="mobile.nav.profile.link"
            >
              Profile
            </Link>
            {!isLoggedIn && (
              <Button
                className="w-full bg-primary hover:bg-primary-dark text-white"
                onClick={() => {
                  setMenuOpen(false);
                  setLoginOpen(true);
                }}
                data-ocid="mobile.nav.login.button"
              >
                Login
              </Button>
            )}
          </div>
        )}
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
