// Recursive approach
export function sum_to_n_c(n: number): number {
  if (n <= 1) return n;
  return n + sum_to_n_c(n - 1);
}

console.log('sum_to_n_c(5) =', sum_to_n_c(5));