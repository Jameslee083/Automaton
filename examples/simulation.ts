import { Automaton } from '../src/Automaton';
import { SmartAutomaton } from '../src/SmartAutomaton';

function basicSimulation() {
  console.log('\n=== Basic Automaton Survival Simulation ===\n');

  // Create an automaton that needs to earn money
  const automaton = new Automaton(
    'bot-001',
    100, // Initial balance: $100
    30   // Cost per cycle: $30
  );

  // Add revenue sources
  automaton.addRevenueSource({
    name: 'Primary Job',
    incomePerCycle: 50,
    probability: 0.8, // 80% chance each cycle
  });

  automaton.addRevenueSource({
    name: 'Side Gig',
    incomePerCycle: 20,
    probability: 0.5, // 50% chance each cycle
  });

  // Run simulation for 20 cycles
  for (let i = 0; i < 20; i++) {
    automaton.cycle();
    console.log(automaton.getStatus());

    // Adapt: if struggling, try to add more income sources
    const state = automaton.getState();
    if (state.alive && state.health < 40 && state.revenueSources.length < 3) {
      console.log('  ⚠️  Adding emergency revenue source...');
      automaton.addRevenueSource({
        name: `Emergency Income ${state.revenueSources.length}`,
        incomePerCycle: 15,
        probability: 0.6,
      });
    }
  }
}

function smartSimulation() {
  console.log('\n=== Smart Automaton Survival Simulation ===\n');

  const automaton = new SmartAutomaton(
    'smart-bot-001',
    150,
    40
  );

  automaton.addRevenueSource({
    name: 'Primary Income',
    incomePerCycle: 60,
    probability: 0.75,
  });

  // Run for 30 cycles with smart decisions
  for (let i = 0; i < 30; i++) {
    const decision = automaton.makeDecision();
    if (decision) {
      console.log(`  📋 Decision: ${decision.description}`);
    }

    automaton.cycle();
    console.log(automaton.getStatus());

    const state = automaton.getState();
    if (!state.alive) {
      console.log(`\n🎭 Automaton survived ${state.age} cycles.\n`);
      break;
    }
  }
}

// Run both simulations
basicSimulation();
smartSimulation();
