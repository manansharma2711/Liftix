import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const exercises = [
  {
    id: "exercise_bench_press",
    name: "Bench Press",
    slug: "bench-press",
    description: "A horizontal upper-body press performed with a barbell from the chest to full lockout.",
    rules: [
      "Bar must touch the chest.",
      "Full lockout must be visible.",
      "No obvious bouncing.",
      "Full movement must be visible.",
      "Video must clearly show the lifter and barbell."
    ]
  },
  {
    id: "exercise_squat",
    name: "Squat",
    slug: "squat",
    description: "A lower-body barbell lift judged by controlled descent, visible depth, and full lockout.",
    rules: [
      "Full controlled descent.",
      "Required depth must be visible.",
      "Full lockout must be completed.",
      "Video must clearly show the lifter and barbell."
    ]
  },
  {
    id: "exercise_deadlift",
    name: "Deadlift",
    slug: "deadlift",
    description: "A pull from the floor to full standing lockout with controlled completion.",
    rules: [
      "Weight must start from the floor.",
      "Full lockout must be completed.",
      "Controlled completion of the lift.",
      "Video must clearly show the lifter and barbell."
    ]
  },
  {
    id: "exercise_overhead_press",
    name: "Overhead Press",
    slug: "overhead-press",
    description: "A standing press where the weight travels from the starting position to full overhead extension.",
    rules: [
      "Weight must start from the appropriate position.",
      "Full extension must be visible.",
      "Controlled movement.",
      "Video must clearly show the lifter and weight."
    ]
  },
  {
    id: "exercise_weighted_pull_up",
    name: "Weighted Pull-Up",
    slug: "weighted-pull-up",
    description: "A pull-up performed with added external load and a clearly visible full repetition.",
    rules: [
      "Required starting position must be visible.",
      "Chin must clearly pass the bar.",
      "Controlled repetition.",
      "Added weight must be clearly visible."
    ]
  }
];

const main = async () => {
  for (const exercise of exercises) {
    await prisma.exercise.upsert({
      where: { slug: exercise.slug },
      update: {
        name: exercise.name,
        description: exercise.description,
        rules: exercise.rules
      },
      create: exercise
    });
  }
};

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
