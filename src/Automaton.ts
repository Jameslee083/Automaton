export interface RevenueSource {
  name: string;
  incomePerCycle: number;
  probability: number; // 0-1, chance to generate income
}

export interface AutomatonState {
  id: string;
  balance: number;
  costPerCycle: number;
  health: number;
  age: number;
  alive: boolean;
  revenueSources: RevenueSource[];
}

export class Automaton {
  protected state: AutomatonState;
  protected cycleCount: number = 0;

  constructor(
    id: string,
    initialBalance: number,
    costPerCycle: number,
    revenueSources: RevenueSource[] = []
  ) {
    this.state = {
      id,
      balance: initialBalance,
      costPerCycle,
      health: 100,
      age: 0,
      alive: true,
      revenueSources,
    };
  }

  /**
   * Execute one cycle of the automaton's life
   * Revenue is generated, costs are deducted, and health is adjusted
   */
  cycle(): void {
    if (!this.state.alive) return;

    this.cycleCount++;
    this.state.age++;

    // Generate revenue from all sources
    let totalRevenue = 0;
    for (const source of this.state.revenueSources) {
      if (Math.random() < source.probability) {
        totalRevenue += source.incomePerCycle;
      }
    }

    this.state.balance += totalRevenue;

    // Deduct operating costs
    this.state.balance -= this.state.costPerCycle;

    // Update health based on balance
    this.updateHealth();

    // Check if automaton dies
    if (this.state.balance < 0 || this.state.health <= 0) {
      this.state.alive = false;
    }
  }

  private updateHealth(): void {
    const healthThreshold = this.state.costPerCycle * 2; // Need 2 cycles worth of reserves

    if (this.state.balance >= healthThreshold) {
      this.state.health = Math.min(100, this.state.health + 5);
    } else if (this.state.balance >= this.state.costPerCycle) {
      // Stable but not thriving
      this.state.health = Math.max(this.state.health - 2, 50);
    } else {
      // Struggling - health decays rapidly
      this.state.health = Math.max(0, this.state.health - 10);
    }
  }

  /**
   * Add a new revenue source (e.g., new business line, product, etc.)
   */
  addRevenueSource(source: RevenueSource): void {
    if (this.state.alive) {
      this.state.revenueSources.push(source);
    }
  }

  /**
   * Reduce operating costs (e.g., optimization, efficiency improvements)
   */
  optimizeCosts(factor: number): void {
    this.state.costPerCycle *= factor;
  }

  /**
   * Get current state
   */
  getState(): AutomatonState {
    return { ...this.state };
  }

  /**
   * Get human-readable status
   */
  getStatus(): string {
    return this.state.alive
      ? `🤖 Cycle ${this.cycleCount} | Balance: $${this.state.balance.toFixed(2)} | Health: ${this.state.health.toFixed(0)}%`
      : `💀 Dead at age ${this.state.age} | Final balance: $${this.state.balance.toFixed(2)}`;
  }
}
