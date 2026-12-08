/** Tiny class-name joiner (avoids loading tailwind-merge on the critical path). */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
