export const CHOICES = ["rock", "paper", "scissors"];

export function labelChoice(c) {
  return c.charAt(0).toUpperCase() + c.slice(1);
}
