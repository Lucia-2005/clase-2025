import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

//permite meter todas las variables con scripts que usen tailwinds que quieras
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
