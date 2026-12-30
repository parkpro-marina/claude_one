export function copyrightYears(firstYear: number, currentYear: number): string {
  return currentYear > firstYear
    ? `${firstYear}–${currentYear}`
    : `${firstYear}`;
}
