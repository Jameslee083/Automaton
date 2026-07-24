# Automaton 🤖

An entity that must generate revenue to survive. If it doesn't earn enough to cover its operating costs, its health degrades and it eventually dies.

## Concept

The Automaton is a simulation of a self-sustaining entity that:
- Must generate income from multiple revenue sources
- Pays operating costs each cycle
- Tracks health based on financial reserves
- Dies if balance goes negative or health reaches 0
- Can adapt by adding revenue sources or optimizing costs

## Features

✅ **Revenue Generation** - Multiple income sources with probability-based success
✅ **Cost Pressure** - Must earn enough to cover operating costs
✅ **Health Degradation** - Low reserves = declining health
✅ **Death Condition** - Balance goes negative or health reaches 0
✅ **Adaptation** - Can add revenue sources or optimize costs
✅ **Simulation** - Deterministic cycles to track entity lifecycle

## Getting Started

```bash
npm install
npm run build
npm start
```

## Usage

See `examples/simulation.ts` for a complete example.
