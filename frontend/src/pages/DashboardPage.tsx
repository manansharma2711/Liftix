import { motion } from "framer-motion";
import { Mail, UserCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useLogout } from "../hooks/useAuth";
import { useAuthStore } from "../stores/authStore";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";

export const DashboardPage = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  const handleLogout = async () => {
    await logout.mutateAsync();
    navigate("/");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Welcome{user?.fullName ? `, ${user.fullName}` : ""}</CardTitle>
          <CardDescription>Your authentication foundation is active.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-3 rounded-lg border bg-background p-4">
            <div className="flex items-center gap-3">
              <UserCircle className="text-primary" size={20} />
              <span className="font-medium">{user?.fullName ?? "Authenticated user"}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <Mail size={20} />
              <span>{user?.email ?? "Email loading..."}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/submit-pr">Submit PR</Link>
            </Button>
            <Button asChild>
              <Link to="/profile">View profile</Link>
            </Button>
            <Button variant="outline" onClick={handleLogout} disabled={logout.isPending}>
              {logout.isPending ? "Logging out..." : "Logout"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
