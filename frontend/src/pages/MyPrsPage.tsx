import { motion } from "framer-motion";
import { Dumbbell, FileVideo } from "lucide-react";
import { Link } from "react-router-dom";
import { useMyPrSubmissions } from "../hooks/usePrSubmissions";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value));

export const MyPrsPage = () => {
  const prsQuery = useMyPrSubmissions();
  const submissions = prsQuery.data?.submissions ?? [];

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-black">My PRs</h1>
          <p className="mt-2 text-muted-foreground">Your submitted PR history. Verification comes in a future phase.</p>
        </div>
        <Button asChild>
          <Link to="/submit-pr">Submit PR</Link>
        </Button>
      </div>

      {prsQuery.isLoading ? <p className="text-muted-foreground">Loading PR history...</p> : null}
      {prsQuery.isError ? <p className="text-destructive">Unable to load PR history.</p> : null}

      {!prsQuery.isLoading && submissions.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No PRs yet</CardTitle>
            <CardDescription>Submit your first lift video to start building your history.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/submit-pr">Submit PR</Link>
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {submissions.map((submission) => (
          <Card key={submission.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-xl">{submission.exercise.name}</CardTitle>
                  <CardDescription>{formatDate(submission.submittedAt)}</CardDescription>
                </div>
                <span className="rounded-full border bg-muted px-3 py-1 text-xs font-bold">{submission.status}</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2 text-sm">
                <div className="flex items-center gap-2 font-semibold">
                  <Dumbbell size={17} className="text-primary" />
                  {submission.weight} kg x {submission.reps}
                </div>
                <p className="text-muted-foreground">Bodyweight: {submission.bodyWeightAtSubmission} kg</p>
                <p className="text-muted-foreground">Category: {submission.weightCategoryAtSubmission}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="sm">
                  <Link to={`/prs/${submission.id}`}>Open details</Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href={submission.videoUrl} target="_blank" rel="noreferrer">
                    <FileVideo size={16} />
                    Video
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.section>
  );
};
