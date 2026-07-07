import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useRegister } from "../hooks/useAuth";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { Select } from "../components/ui/Select";

const HOSTEL_OPTIONS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "PG", "Q"];
const YEAR_OPTIONS = [
  { label: "1st Year", value: 1 },
  { label: "2nd Year", value: 2 },
  { label: "3rd Year", value: 3 },
  { label: "4th Year", value: 4 }
];
const GENDER_OPTIONS = ["Male", "Female"] as const;

type FormErrors = {
  hostel?: string;
  year?: string;
  gender?: string;
};

export const RegisterPage = () => {
  const navigate = useNavigate();
  const register = useRegister();
  const [errors, setErrors] = useState<FormErrors>({});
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

    const nextErrors: FormErrors = {};
    const selectedYear = Number(form.year);

    if (!HOSTEL_OPTIONS.includes(form.hostel)) {
      nextErrors.hostel = "Please select a valid hostel.";
    }

    if (!YEAR_OPTIONS.some((option) => option.value === selectedYear)) {
      nextErrors.year = "Please select a valid academic year.";
    }

    if (!GENDER_OPTIONS.includes(form.gender as (typeof GENDER_OPTIONS)[number])) {
      nextErrors.gender = "Please select Male or Female.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    await register.mutateAsync({
      ...form,
      year: selectedYear,
      gender: form.gender as "Male" | "Female"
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
              <Select
                id="hostel"
                value={form.hostel}
                onChange={(event) => setForm((value) => ({ ...value, hostel: event.target.value }))}
                required
              >
                <option value="">Select hostel</option>
                {HOSTEL_OPTIONS.map((hostel) => (
                  <option key={hostel} value={hostel}>
                    {hostel}
                  </option>
                ))}
              </Select>
              {errors.hostel ? <p className="text-sm font-medium text-destructive">{errors.hostel}</p> : null}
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
              <Select
                id="year"
                value={form.year}
                onChange={(event) => setForm((value) => ({ ...value, year: event.target.value }))}
                required
              >
                <option value="">Select year</option>
                {YEAR_OPTIONS.map((year) => (
                  <option key={year.value} value={year.value}>
                    {year.label}
                  </option>
                ))}
              </Select>
              {errors.year ? <p className="text-sm font-medium text-destructive">{errors.year}</p> : null}
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="gender">Gender</Label>
              <Select
                id="gender"
                value={form.gender}
                onChange={(event) => setForm((value) => ({ ...value, gender: event.target.value }))}
                required
              >
                <option value="">Select gender</option>
                {GENDER_OPTIONS.map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </Select>
              {errors.gender ? <p className="text-sm font-medium text-destructive">{errors.gender}</p> : null}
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
