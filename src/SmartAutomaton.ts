import { Automaton, RevenueSource } from './Automaton';

export interface Decision {
  type: 'add_revenue' | 'cut_costs' | 'invest';
  impact: number;
  risk: number;
  description: string;
}

export class SmartAutomaton extends Automaton {
  private decisions: Decision[] = [];
  private stressLevel: number = 0;

  /**
   * AI-like decision making: survive by adapting
   */
  makeDecision(): Decision | null {
    const state = this.getState();

    // Calculate stress level (0-1)
    this.stressLevel = 1 - state.balance / (state.costPerCycle * 5);
    this.stressLevel = Math.max(0, Math.min(1, this.stressLevel));

    // If desperate, make risky decisions
    if (state.health < 30) {
      const decision: Decision = {
        type: 'add_revenue',
        impact: 40,
        risk: 0.9, // Very risky
        description: `Desperate: Adding high-risk revenue source (${state.health.toFixed(0)}% health)`,
      };
      this.recordDecision(decision);
      return decision;
    }

    // If struggling, optimize costs
    if (state.health < 60) {
      this.optimizeCosts(0.9);
      const decision: Decision = {
        type: 'cut_costs',
        impact: 3, // 10% cost reduction
        risk: 0.2,
        description: 'Cutting costs by 10% to improve margins',
      };
      this.recordDecision(decision);
      return decision;
    }

    // If stable and healthy, invest in growth
    if (state.health > 80 && state.balance > state.costPerCycle * 5) {
      const decision: Decision = {
        type: 'invest',
        impact: 25,
        risk: 0.3,
        description: 'Investing in new revenue stream (healthy position)',
      };
      this.recordDecision(decision);
      return decision;
    }

    return null;
  }

  private recordDecision(decision: Decision): void {
    this.decisions.push(decision);
  }

  getDecisions(): Decision[] {
    return [...this.decisions];
  }

  getStressLevel(): number {
    return this.stressLevel;
  }
}
