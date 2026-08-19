import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Camera, CalendarDays, Mail, Scale, UserCircle } from "lucide-react";
import { GENDER_OPTIONS, HOSTEL_OPTIONS, YEAR_OPTIONS } from "../constants/profileOptions";
import { useProfile, useUpdateBodyWeight, useUpdateProfile, useUploadProfilePicture } from "../hooks/useProfile";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Label } from "../components/ui/Label";
import { Select } from "../components/ui/Select";
import { Textarea } from "../components/ui/Textarea";

const MAX_PROFILE_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_PROFILE_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

type ProfileForm = {
  fullName: string;
  hostel: string;
  branch: string;
  year: string;
  gender: string;
  bio: string;
  profilePicture: string;
};

const formatDate = (value?: string | null) => {
  if (!value) return "Not available";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
};

export const ProfilePage = () => {
  const profileQuery = useProfile();
  const updateProfile = useUpdateProfile();
  const uploadProfilePicture = useUploadProfilePicture();
  const updateBodyWeight = useUpdateBodyWeight();
  const [profileMessage, setProfileMessage] = useState("");
  const [imageError, setImageError] = useState("");
  const [bodyWeight, setBodyWeight] = useState("");
  const [form, setForm] = useState<ProfileForm>({
    fullName: "",
    hostel: "",
    branch: "",
    year: "",
    gender: "",
    bio: "",
    profilePicture: ""
  });

  const profile = profileQuery.data?.profile;
  const user = profile?.user;
  const currentWeight = profile?.currentWeight;

  useEffect(() => {
    if (!user) return;

    setForm({
      fullName: user.fullName,
      hostel: user.hostel ?? "",
      branch: user.branch ?? "",
      year: user.year ? String(user.year) : "",
      gender: user.gender ?? "",
      bio: user.bio ?? "",
      profilePicture: user.profilePicture ?? ""
    });
  }, [user]);

  const bodyWeightLockMessage = useMemo(() => {
    if (!profile || profile.canUpdateBodyWeight) return "";

    return `Body weight can only be updated once every 30 days. You can update it again on ${formatDate(
      profile.nextBodyWeightUpdateAt
    )}.`;
  }, [profile]);

  const handleProfileSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileMessage("");

    await updateProfile.mutateAsync({
      fullName: form.fullName,
      hostel: form.hostel,
      branch: form.branch,
      year: Number(form.year),
      gender: form.gender as "Male" | "Female",
      bio: form.bio,
      profilePicture: form.profilePicture
    });

    setProfileMessage("Profile updated successfully.");
  };

  const handleImageChange = async (file?: File) => {
    setImageError("");

    if (!file) return;

    if (!ALLOWED_PROFILE_IMAGE_TYPES.includes(file.type)) {
      setImageError("Profile picture must be a JPG, PNG, or WebP image.");
      return;
    }

    if (file.size > MAX_PROFILE_IMAGE_SIZE) {
      setImageError("Profile picture must be 5 MB or smaller.");
      return;
    }

    await uploadProfilePicture.mutateAsync(file);
  };

  const handleBodyWeightSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!bodyWeight) return;

    await updateBodyWeight.mutateAsync({
      weight: Number(bodyWeight)
    });

    setBodyWeight("");
  };

  if (profileQuery.isLoading) {
    return <p className="text-muted-foreground">Loading profile...</p>;
  }

  if (profileQuery.isError || !profile || !user) {
    return <p className="text-destructive">Unable to load your profile. Please try again.</p>;
  }

  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Your verified strength identity starts here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-muted">
                {user.profilePicture ? (
                  <img src={user.profilePicture} alt={user.fullName} className="h-full w-full object-cover" />
                ) : (
                  <UserCircle size={44} className="text-muted-foreground" />
                )}
              </div>
              <div className="min-w-0">
                <h1 className="break-words text-2xl font-bold">{user.fullName}</h1>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail size={16} />
                  {user.email}
                </p>
              </div>
            </div>

            <div className="grid gap-3 rounded-lg border bg-background p-4">
              <ProfileFact label="Hostel" value={user.hostel} />
              <ProfileFact label="Branch" value={user.branch} />
              <ProfileFact label="Year" value={user.year ? `${user.year}${user.year === 1 ? "st" : user.year === 2 ? "nd" : user.year === 3 ? "rd" : "th"} Year` : null} />
              <ProfileFact label="Gender" value={user.gender} />
              <ProfileFact label="Bio" value={user.bio} />
              <ProfileFact label="Joined" value={formatDate(user.createdAt)} icon={<CalendarDays size={16} />} />
            </div>

            <div className="grid gap-3 rounded-lg border bg-background p-4">
              <div className="flex items-center gap-2 font-semibold">
                <Scale size={18} className="text-primary" />
                Body weight
              </div>
              <ProfileFact label="Current" value={currentWeight ? `${currentWeight.weight} kg` : "Not set"} />
              <ProfileFact label="Category" value={currentWeight?.weightCategory ?? "Not set"} />
              <ProfileFact label="Last updated" value={currentWeight ? formatDate(currentWeight.createdAt) : "Not set"} />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Edit profile</CardTitle>
              <CardDescription>Email is read-only. All other profile fields can be maintained here.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleProfileSubmit}>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input
                    id="fullName"
                    value={form.fullName}
                    onChange={(event) => setForm((value) => ({ ...value, fullName: event.target.value }))}
                    required
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" value={user.email} readOnly className="text-muted-foreground" />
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
                </div>
                <div className="space-y-2">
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
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    maxLength={280}
                    value={form.bio}
                    onChange={(event) => setForm((value) => ({ ...value, bio: event.target.value }))}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="profilePicture">Profile picture URL</Label>
                  <Input
                    id="profilePicture"
                    value={form.profilePicture}
                    onChange={(event) => setForm((value) => ({ ...value, profilePicture: event.target.value }))}
                    placeholder="https://res.cloudinary.com/..."
                  />
                </div>
                {profileMessage ? <p className="text-sm font-medium text-primary sm:col-span-2">{profileMessage}</p> : null}
                {updateProfile.error ? (
                  <p className="text-sm font-medium text-destructive sm:col-span-2">{updateProfile.error.message}</p>
                ) : null}
                <Button className="sm:col-span-2" type="submit" disabled={updateProfile.isPending}>
                  {updateProfile.isPending ? "Saving..." : "Save profile"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Profile picture upload</CardTitle>
              <CardDescription>Images are validated, compressed, uploaded to Cloudinary, and saved as a URL.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Label htmlFor="profileImage" className="flex cursor-pointer items-center justify-center gap-2 rounded-md border bg-background px-4 py-6 text-sm font-semibold transition hover:bg-muted">
                <Camera size={18} />
                Choose JPG, PNG, or WebP
              </Label>
              <Input
                id="profileImage"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(event) => handleImageChange(event.target.files?.[0])}
              />
              {uploadProfilePicture.isPending ? <p className="text-sm text-muted-foreground">Uploading image...</p> : null}
              {imageError ? <p className="text-sm font-medium text-destructive">{imageError}</p> : null}
              {uploadProfilePicture.error ? (
                <p className="text-sm font-medium text-destructive">{uploadProfilePicture.error.message}</p>
              ) : null}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Body weight</CardTitle>
              <CardDescription>The latest weight history record is your current body weight.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleBodyWeightSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="bodyWeight">Current body weight in kg</Label>
                  <Input
                    id="bodyWeight"
                    type="number"
                    min="30"
                    max="300"
                    step="0.1"
                    value={bodyWeight}
                    onChange={(event) => setBodyWeight(event.target.value)}
                    disabled={!profile.canUpdateBodyWeight}
                    required
                  />
                </div>
                {bodyWeightLockMessage ? <p className="text-sm font-medium text-destructive">{bodyWeightLockMessage}</p> : null}
                {updateBodyWeight.error ? (
                  <p className="text-sm font-medium text-destructive">{updateBodyWeight.error.message}</p>
                ) : null}
                <Button type="submit" disabled={!profile.canUpdateBodyWeight || updateBodyWeight.isPending}>
                  {updateBodyWeight.isPending ? "Updating..." : "Update body weight"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.section>
  );
};

type ProfileFactProps = {
  label: string;
  value?: string | number | null;
  icon?: React.ReactNode;
};

const ProfileFact = ({ label, value, icon }: ProfileFactProps) => (
  <div className="flex items-start justify-between gap-4 text-sm">
    <span className="flex items-center gap-2 text-muted-foreground">
      {icon}
      {label}
    </span>
    <span className="max-w-[60%] break-words text-right font-medium">{value || "Not set"}</span>
  </div>
);
