export function toggle(doneSteps: number[], index: number): number[] {
  return doneSteps.includes(index)
    ? doneSteps.filter((step) => step !== index)
    : [...doneSteps, index].sort((a, b) => a - b);
}
