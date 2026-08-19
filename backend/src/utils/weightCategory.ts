export const getWeightCategory = (weight: number) => {
  if (weight < 60) return "Below 60 kg";
  if (weight < 75) return "60-75 kg";
  if (weight < 90) return "75-90 kg";
  if (weight < 100) return "90-100 kg";
  return "100+ kg";
};
