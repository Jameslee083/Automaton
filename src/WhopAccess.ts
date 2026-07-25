import { Whop } from '@whop/sdk';

export interface WhopRevenueSource {
  id: string;
  name: string;
  income: number;
}

export class WhopAccess {
  private api: any;
  private apiKey: string;
  private isConnected: boolean = false;

  constructor() {
    this.apiKey = process.env.WHOP_API_KEY || '';
    if (this.apiKey) {
      // Note: This assumes standard Whop SDK usage
      this.api = new Whop({ apiKey: `Bearer ${this.apiKey}` });
      this.isConnected = true;
      console.log('✅ Connected to Whop API');
    } else {
      console.warn('⚠️ No WHOP_API_KEY found in environment. Whop integration is disabled.');
    }
  }

  /**
   * Check if we can access the Whop API
   */
  hasAccess(): boolean {
    return this.isConnected;
  }

  /**
   * Fetch current revenue/balance from Whop
   * For the sake of this simulation, we simulate parsing recent transactions
   */
  async fetchRealRevenue(): Promise<number> {
    if (!this.hasAccess()) {
      return 0;
    }

    try {
      // Fetch actual payments
      const payments = await this.api.payments.list({});
      let total = 0;
      if (payments && payments.data) {
        for(const p of payments.data) {
          total += (p.amount_after_fees || 0);
        }
      }

      console.log(`🤑 Fetched real revenue from Whop: ${total}`);
      return total;
    } catch (error) {
      console.error('❌ Error fetching from Whop API', error);
      return 0;
    }
  }


  /**
   * Withdraw funds using Whop API
   */
  async withdraw(amount: number, companyId: string, currency: string = 'usd'): Promise<boolean> {
    if (!this.hasAccess()) {
      console.warn('⚠️ Cannot withdraw: No Whop access');
      return false;
    }

    try {
      console.log(`💸 Attempting to withdraw ${amount} ${currency.toUpperCase()}...`);
      const withdrawal = await this.api.withdrawals.create({
        amount,
        company_id: companyId,
        currency
      });

      console.log(`✅ Successfully requested withdrawal of ${amount} ${currency.toUpperCase()} (ID: ${withdrawal.id})`);
      return true;
    } catch (error) {
      console.error('❌ Error requesting withdrawal from Whop API', error);
      return false;
    }
  }
}
