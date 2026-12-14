export function FormatTimes (minutes: number) {
  const hour = Math.floor(minutes/60);
  const mins = minutes % 60;
  return `${hour} hours ${mins} minutes`   
}