import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useMyPrSubmission } from "../hooks/usePrSubmissions";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value));

export const PrDetailPage = () => {
  const { id } = useParams();
  const prQuery = useMyPrSubmission(id);
  const submission = prQuery.data?.submission;

  if (prQuery.isLoading) {
    return <p className="text-muted-foreground">Loading PR details...</p>;
  }

  if (prQuery.isError || !submission) {
    return <p className="text-destructive">Unable to load this PR submission.</p>;
  }

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <Button asChild variant="ghost">
        <Link to="/prs">
          <ArrowLeft size={16} />
          Back to My PRs
        </Link>
      </Button>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle>{submission.exercise.name}</CardTitle>
                <CardDescription>{formatDate(submission.submittedAt)}</CardDescription>
              </div>
              <span className="w-fit rounded-full border bg-muted px-3 py-1 text-xs font-bold">{submission.status}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <video src={submission.videoUrl} controls className="aspect-video w-full rounded-lg border bg-black" />
            <div className="grid gap-3 rounded-lg border bg-background p-4 text-sm">
              <DetailFact label="Lift" value={`${submission.weight} kg x ${submission.reps}`} />
              <DetailFact label="Bodyweight at submission" value={`${submission.bodyWeightAtSubmission} kg`} />
              <DetailFact label="Weight category" value={submission.weightCategoryAtSubmission} />
              <DetailFact label="Status" value={submission.status} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Exercise rules</CardTitle>
            <CardDescription>{submission.exercise.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {submission.exercise.rules.map((rule) => (
                <li key={rule} className="rounded-md border bg-background p-3">
                  {rule}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
};

const DetailFact = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start justify-between gap-4">
    <span className="text-muted-foreground">{label}</span>
    <span className="max-w-[60%] break-words text-right font-medium">{value}</span>
  </div>
);
