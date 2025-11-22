import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RocketIcon } from "lucide-react";
import { getCurrentUser, logout } from "@/lib/localStorage";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const handleLogout = () => {
    logout();
    navigate("/");
    window.location.reload();
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <RocketIcon className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-primary">CampusRaise</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/") ? "text-primary" : "text-foreground/80"
              }`}
            >
              Home
            </Link>
            <Link
              to="/projects"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/projects") ? "text-primary" : "text-foreground/80"
              }`}
            >
              Projects
            </Link>
            {currentUser && (
              <>
                <Link
                  to="/start-project"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive("/start-project") ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  Start Project
                </Link>
                <Link
                  to="/dashboard"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive("/dashboard") ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  Dashboard
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {currentUser ? (
              <>
                <span className="text-sm text-muted-foreground hidden md:inline">
                  {currentUser.name}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/auth">
                <Button variant="outline" size="sm">
                  Login / Sign Up
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
