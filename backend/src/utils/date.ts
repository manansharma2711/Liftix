const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const daysBetween = (from: Date, to = new Date()) =>
  Math.floor((to.getTime() - from.getTime()) / DAY_IN_MS);

export const addDays = (date: Date, days: number) => new Date(date.getTime() + days * DAY_IN_MS);
