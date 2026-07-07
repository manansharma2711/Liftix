import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const LandingPage = () => (
  <section className="grid min-h-[calc(100vh-9rem)] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-7"
    >
      <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground">
        <ShieldCheck size={16} className="text-primary" />
        Verified PR competitions for campus athletes
      </div>
      <div className="space-y-4">
        <h1 className="max-w-3xl text-5xl font-black tracking-normal text-foreground sm:text-6xl">
          Liftix
        </h1>
        <p className="text-2xl font-semibold text-primary">Verified Strength. Real Competition.</p>
        <p className="max-w-xl text-lg leading-8 text-muted-foreground">
          Upload video-based personal records, build trust through verification, and compete on
          campus leaderboards as the platform grows.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link to="/register" className="inline-flex items-center gap-2">
            Register <ArrowRight size={18} />
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/login">Login</Link>
        </Button>
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative hidden min-h-[26rem] overflow-hidden rounded-lg border bg-card p-6 shadow-soft lg:block"
    >
      <div className="absolute inset-x-0 top-0 h-2 bg-primary" />
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-3">
          <p className="text-sm font-semibold text-muted-foreground">Phase 1 Foundation</p>
          <h2 className="text-3xl font-bold">Authentication first, competition next.</h2>
        </div>
        <div className="grid gap-3">
          {["Register securely", "Login with JWT", "Access protected dashboard"].map((item) => (
            <div key={item} className="rounded-md border bg-background p-4 font-medium">
              {item}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  </section>
);
