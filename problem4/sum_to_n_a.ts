// Iterative approach
export function sum_to_n_a(n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

console.log('sum_to_n_a(5) =', sum_to_n_a(5));
