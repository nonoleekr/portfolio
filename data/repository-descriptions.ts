import type { GitHubRepo } from "@/types";

const descriptions: Record<string, string> = {
  "nonoleekr/simple-ecommerce-cart-system":
    "Java Swing shopping cart that uses linked lists for cart items and a FIFO queue for orders.",
  "nonoleekr/ctf-challenges":
    "Capture the Flag challenge write-ups organized by category, with notes on the reasoning behind each solution.",
  "nonoleekr/freecodecamp":
    "Completed freeCodeCamp exercises and projects documenting hands-on practice with web development.",
  "nonoleekr/ctf-agent":
    "Python project for studying Capture the Flag challenges and documenting findings from practice exercises.",
  "nonoleekr/portfolio":
    "Next.js portfolio featuring project screenshots, experience, credentials, and a downloadable resume.",
  "nonoleekr/data-structures-algorithms":
    "Java exercises covering data structures, searching, sorting, and time complexity.",
};

export function getRepositoryDescription(repo: GitHubRepo) {
  return descriptions[repo.full_name.toLowerCase()] ?? repo.description?.trim();
}
