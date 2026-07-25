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

  /**
   * Withdraw funds using real Whop API
   */
  async withdrawReal(amount: number, companyId: string, currency: string = 'usd'): Promise<boolean> {
    const state = this.getState();
    if (!state.alive) return false;

    if (amount <= 0) {
      console.warn('⚠️ Cannot withdraw 0 or negative amount');
      return false;
    }

    if (this.state.balance < amount) {
      console.warn(`⚠️ Insufficient balance to withdraw ${amount}. Current balance: ${this.state.balance}`);
      return false;
    }

    if (this.whop.hasAccess()) {
      const success = await this.whop.withdraw(amount, companyId, currency);
      if (success) {
        this.state.balance -= amount;
        return true;
      }
    }

    return false;
  }
}
