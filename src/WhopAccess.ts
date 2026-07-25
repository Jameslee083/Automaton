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
      this.api = new Whop({ apiKey: this.apiKey });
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
      let total = 0;
      const pages = await this.api.payments.list({ company_id: 'biz_vcmOLK8JBChV3T' });
      for await (const payment of pages) {
        if (payment.amount_after_fees) {
          total += payment.amount_after_fees;
        }
      }

      console.log(`🤑 Fetched real revenue from Whop: $${total}`);
      return total;
    } catch (error) {
      console.error('❌ Error fetching from Whop API', error);
      return 0;
    }
  }
}
