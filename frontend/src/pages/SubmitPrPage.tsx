import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, FileVideo, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useExercises } from "../hooks/useExercises";
import { useSubmitPr } from "../hooks/usePrSubmissions";
import { useProfile } from "../hooks/useProfile";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { Select } from "../components/ui/Select";

const MAX_VIDEO_SIZE = 100 * 1024 * 1024;
const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm"];

const formatFileSize = (size: number) => `${(size / (1024 * 1024)).toFixed(1)} MB`;

export const SubmitPrPage = () => {
  const exercisesQuery = useExercises();
  const profileQuery = useProfile();
  const submitPr = useSubmitPr();
  const [exerciseId, setExerciseId] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [video, setVideo] = useState<File | null>(null);
  const [videoError, setVideoError] = useState("");
  const [successId, setSuccessId] = useState("");

  const exercises = exercisesQuery.data?.exercises ?? [];
  const profile = profileQuery.data?.profile;
  const selectedExercise = exercises.find((exercise) => exercise.id === exerciseId);
  const videoPreviewUrl = useMemo(() => (video ? URL.createObjectURL(video) : ""), [video]);

  const missingBodyWeight = profileQuery.isSuccess && !profile?.currentWeight;

  useEffect(() => {
    return () => {
      if (videoPreviewUrl) {
        URL.revokeObjectURL(videoPreviewUrl);
      }
    };
  }, [videoPreviewUrl]);

  const handleVideoChange = (file?: File) => {
    setVideoError("");

    if (!file) return;

    if (!ALLOWED_VIDEO_TYPES.includes(file.type)) {
      setVideoError("PR video must be an MP4, MOV, or WebM file.");
      return;
    }

    if (file.size > MAX_VIDEO_SIZE) {
      setVideoError("PR video must be 100 MB or smaller.");
      return;
    }

    setVideo(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessId("");

    if (!video) {
      setVideoError("A PR video is required.");
      return;
    }

    const result = await submitPr.mutateAsync({
      exerciseId,
      weight: Number(weight),
      reps: Number(reps),
      video
    });

    setSuccessId(result.submission.id);
    setExerciseId("");
    setWeight("");
    setReps("");
    setVideo(null);
  };

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-black">Submit PR</h1>
          <p className="mt-2 text-muted-foreground">Upload a lift video and create a pending PR submission.</p>
        </div>
        <Button asChild variant="outline">
          <Link to="/prs">My PRs</Link>
        </Button>
      </div>

      {missingBodyWeight ? (
        <Card>
          <CardHeader>
            <CardTitle>Complete body weight first</CardTitle>
            <CardDescription>PR submissions need a bodyweight snapshot for future leaderboard accuracy.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/profile">Go to profile</Link>
            </Button>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Submission details</CardTitle>
            <CardDescription>Select an exercise, enter the lift, and attach the required video.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="exercise">Exercise</Label>
                <Select id="exercise" value={exerciseId} onChange={(event) => setExerciseId(event.target.value)} required>
                  <option value="">Select exercise</option>
                  {exercises.map((exercise) => (
                    <option key={exercise.id} value={exercise.id}>
                      {exercise.name}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight lifted in kg</Label>
                  <Input
                    id="weight"
                    type="number"
                    min="0.5"
                    max="1000"
                    step="0.5"
                    value={weight}
                    onChange={(event) => setWeight(event.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reps">Reps</Label>
                  <Input
                    id="reps"
                    type="number"
                    min="1"
                    max="100"
                    step="1"
                    value={reps}
                    onChange={(event) => setReps(event.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="video">PR video</Label>
                <Input
                  id="video"
                  type="file"
                  accept="video/mp4,video/quicktime,video/webm"
                  onChange={(event) => handleVideoChange(event.target.files?.[0])}
                  required={!video}
                />
                {videoError ? <p className="text-sm font-medium text-destructive">{videoError}</p> : null}
              </div>

              {submitPr.error ? <p className="text-sm font-medium text-destructive">{submitPr.error.message}</p> : null}
              {successId ? (
                <p className="flex items-center gap-2 text-sm font-medium text-primary">
                  <CheckCircle2 size={16} />
                  PR submitted successfully. It is now pending.
                </p>
              ) : null}

              <Button type="submit" disabled={submitPr.isPending || missingBodyWeight || exercisesQuery.isLoading}>
                {submitPr.isPending ? "Uploading and processing..." : "Submit PR"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Exercise rules</CardTitle>
              <CardDescription>These are informational in Phase 3 and support future verification.</CardDescription>
            </CardHeader>
            <CardContent>
              {selectedExercise ? (
                <div className="space-y-3">
                  <h2 className="font-semibold">{selectedExercise.name}</h2>
                  <p className="text-sm text-muted-foreground">{selectedExercise.description}</p>
                  <ul className="space-y-2 text-sm">
                    {selectedExercise.rules.map((rule) => (
                      <li key={rule} className="rounded-md border bg-background p-3">
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Select an exercise to view its rules.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>Video uploads only start after you submit.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {video ? (
                <>
                  <video src={videoPreviewUrl} controls className="aspect-video w-full rounded-lg border bg-black" />
                  <div className="grid gap-2 text-sm">
                    <PreviewFact label="File" value={video.name} />
                    <PreviewFact label="Size" value={formatFileSize(video.size)} />
                    <PreviewFact label="Exercise" value={selectedExercise?.name ?? "Not selected"} />
                    <PreviewFact label="Lift" value={weight && reps ? `${weight} kg x ${reps}` : "Not set"} />
                  </div>
                  <Button type="button" variant="outline" onClick={() => setVideo(null)}>
                    <Trash2 size={16} />
                    Remove video
                  </Button>
                </>
              ) : (
                <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-lg border bg-background text-center text-muted-foreground">
                  <FileVideo size={36} />
                  <p className="text-sm">Choose a video to preview it here.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.section>
  );
};

const PreviewFact = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start justify-between gap-4">
    <span className="text-muted-foreground">{label}</span>
    <span className="max-w-[65%] break-words text-right font-medium">{value}</span>
  </div>
);
