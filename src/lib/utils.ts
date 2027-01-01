type ClassValue = string | number | false | null | undefined;

/**
 * Joins class names, skipping falsy values.
 *
 * @example cn("px-4", isActive && "font-bold") // "px-4 font-bold"
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
