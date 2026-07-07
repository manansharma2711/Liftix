import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useRegister } from "../hooks/useAuth";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const register = useRegister();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    studentId: "",
    hostel: "",
    branch: "",
    year: "",
    gender: ""
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await register.mutateAsync({
      ...form,
      year: form.year ? Number(form.year) : undefined
    });
    navigate("/dashboard");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create your Liftix account</CardTitle>
          <CardDescription>Phase 1 collects the identity fields future leaderboards will need.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                value={form.fullName}
                onChange={(event) => setForm((value) => ({ ...value, fullName: event.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(event) => setForm((value) => ({ ...value, email: event.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={form.password}
                onChange={(event) => setForm((value) => ({ ...value, password: event.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="studentId">Student ID</Label>
              <Input
                id="studentId"
                value={form.studentId}
                onChange={(event) => setForm((value) => ({ ...value, studentId: event.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hostel">Hostel</Label>
              <Input
                id="hostel"
                value={form.hostel}
                onChange={(event) => setForm((value) => ({ ...value, hostel: event.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="branch">Branch</Label>
              <Input
                id="branch"
                value={form.branch}
                onChange={(event) => setForm((value) => ({ ...value, branch: event.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                type="number"
                min="1"
                max="8"
                value={form.year}
                onChange={(event) => setForm((value) => ({ ...value, year: event.target.value }))}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="gender">Gender</Label>
              <Input
                id="gender"
                value={form.gender}
                onChange={(event) => setForm((value) => ({ ...value, gender: event.target.value }))}
              />
            </div>
            {register.error ? (
              <p className="text-sm font-medium text-destructive sm:col-span-2">{register.error.message}</p>
            ) : null}
            <Button className="sm:col-span-2" type="submit" disabled={register.isPending}>
              {register.isPending ? "Creating account..." : "Register"}
            </Button>
            <p className="text-center text-sm text-muted-foreground sm:col-span-2">
              Already registered?{" "}
              <Link className="font-semibold text-primary" to="/login">
                Login
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
