import { Dumbbell, LogOut } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useLogout } from "../../hooks/useAuth";
import { useAuthStore } from "../../stores/authStore";
import { Button } from "../ui/Button";
import { ThemeToggle } from "./ThemeToggle";

export const Navbar = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  const handleLogout = async () => {
    await logout.mutateAsync();
    navigate("/");
  };

  return (
    <header className="border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Dumbbell size={18} />
          </span>
          <span>Liftix</span>
        </Link>

        <nav className="flex items-center gap-2">
          <ThemeToggle />
          {user ? (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `hidden rounded-md px-3 py-2 text-sm font-medium sm:inline-flex ${
                    isActive ? "bg-muted" : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `hidden rounded-md px-3 py-2 text-sm font-medium sm:inline-flex ${
                    isActive ? "bg-muted" : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                Profile
              </NavLink>
              <NavLink
                to="/prs"
                className={({ isActive }) =>
                  `hidden rounded-md px-3 py-2 text-sm font-medium sm:inline-flex ${
                    isActive ? "bg-muted" : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                My PRs
              </NavLink>
              <Button variant="outline" size="sm" onClick={handleLogout} disabled={logout.isPending}>
                <LogOut size={16} />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild size="sm">
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
