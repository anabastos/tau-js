<p align="center">
  <img src="https://raw.githubusercontent.com/anabastos/tau-js/master/tau.gif" alt="tau" />
  <h3 align="center">TAU</h3>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/math-tau"><img src="https://img.shields.io/npm/v/math-tau.svg" alt="npm version" /></a>
  <a href="https://github.com/anabastos/tau-js/actions/workflows/test.yml"><img src="https://github.com/anabastos/tau-js/actions/workflows/test.yml/badge.svg" alt="test" /></a>
</p>

> The **Greek letter τ (tau)** is a suggested symbol for the circle constant representing the ratio between circumference and radius. The constant is equal to 2π (2 times pi), and approximately 6.28.
> Source: [Wikipedia](https://en.wikipedia.org/wiki/Turn_(angle)#Tau_proposals)

```bash
npm install math-tau
# ou: pnpm add math-tau / yarn add math-tau / bun add math-tau
```

## Why?

**Read the [Tau Manifesto](https://tauday.com/tau-manifesto)!**

[![Pi is Wrong (Vi Hart)](https://img.youtube.com/vi/PIhNNnW1tUo/hqdefault.jpg)](https://www.youtube.com/watch?v=PIhNNnW1tUo)

▶️ *Vídeo: [Pi is Wrong](https://www.youtube.com/watch?v=PIhNNnW1tUo), da Vi Hart*

[![No, really, pi is wrong: The Tau Manifesto by Michael Hartl](https://img.youtube.com/vi/H69YH5TnNXI/hqdefault.jpg)](https://www.youtube.com/watch?v=H69YH5TnNXI)

▶️ *Vídeo: [No, really, pi is wrong: The Tau Manifesto](https://www.youtube.com/watch?v=H69YH5TnNXI), do Michael Hartl*

## Usage

O pacote é o número — zero dependências, zero funções.

### CommonJS

```javascript
const tau = require('math-tau');
```

### ESM

```javascript
import tau from 'math-tau';
// ou, se preferir nomeado:
import { tau, TAU } from 'math-tau';
```

### TypeScript

Tipos inclusos para ESM e CommonJS (`src/tau.d.mts` / `src/tau.d.cts`), sem precisar de `@types/*`:

```typescript
import tau from 'math-tau'; // 6.283185307179586
```

### Exemplos

Circunferência de um círculo (`C = τr`):

```javascript
const circumference = (radius) => tau * radius;
circumference(10); // 62.83185307179586
```

Fórmula de Euler (`e^(iτ) = 1`):

```javascript
const euler = (i) => Math.cos(tau) + i * Math.sin(tau);
euler(0); // 1
```

Estendendo o `Math`:

```javascript
Math.TAU = tau;
```

## Compatibility

- Node 18+ (CommonJS e ESM)
- Bundlers modernos (Vite, webpack, esbuild, Rollup) via campo `exports`

## Testing

```bash
npm test          # node --test (CJS + ESM)
```

O CI roda em Node 20, 22 e 24 (GitHub Actions).

## License

MIT
