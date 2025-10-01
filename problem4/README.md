# Sum to N Functions (TypeScript)

This repo contains 3 different implementations of the `sum_to_n` function in TypeScript:

1. **sum_to_n_a.ts** → Iterative approach (`O(n)` time, `O(1)` space)  
2. **sum_to_n_b.ts** → Mathematical formula (`O(1)` time, `O(1)` space)  
3. **sum_to_n_c.ts** → Recursive approach (`O(n)` time, `O(n)` space due to call stack)  

---

## How to Test

### 1. Install TypeScript (if not installed)
```bash
npm install -g typescript ts-node
```

### 2. Run any file directly
```bash
ts-node sum_to_n_a.ts
ts-node sum_to_n_b.ts
ts-node sum_to_n_c.ts
```