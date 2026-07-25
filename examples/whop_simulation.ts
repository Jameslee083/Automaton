import { config } from 'dotenv';
import { WhopAutomaton } from '../src/WhopAutomaton';

// Load environment variables (like WHOP_API_KEY)
config();

async function runWhopSimulation() {
  console.log('\n=== Whop Automaton Real Revenue Simulation ===\n');

  // Create an automaton that needs to earn money
  const automaton = new WhopAutomaton(
    'whop-bot-001',
    100, // Initial balance: $100
    50   // High Cost per cycle: $50
  );

  // Add traditional revenue sources
  automaton.addRevenueSource({
    name: 'Traditional Job',
    incomePerCycle: 30,
    probability: 0.8, // 80% chance each cycle
  });

  // Run simulation for 10 cycles
  for (let i = 0; i < 10; i++) {
    await automaton.cycleReal();
    console.log(automaton.getStatus());
  }
}

runWhopSimulation();
