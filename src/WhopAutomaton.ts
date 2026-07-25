import { Automaton, RevenueSource, AutomatonState } from './Automaton';
import { WhopAccess } from './WhopAccess';

export class WhopAutomaton extends Automaton {
  private whop: WhopAccess;
  private hasWhopSource: boolean = false;

  constructor(
    id: string,
    initialBalance: number,
    costPerCycle: number,
    revenueSources: RevenueSource[] = []
  ) {
    super(id, initialBalance, costPerCycle, revenueSources);
    this.whop = new WhopAccess();
  }

  /**
   * Override cycle to include real Whop revenue
   */
  async cycleReal(): Promise<void> {
    const state = this.getState();
    if (!state.alive) return;

    // Call standard simulation cycle for non-Whop sources
    this.cycle();

    // Now inject real money if connected
    if (this.whop.hasAccess()) {
      const realRevenue = await this.whop.fetchRealRevenue();
      if (realRevenue > 0) {
        this.state.balance += realRevenue;
      }
    }
  }
}
