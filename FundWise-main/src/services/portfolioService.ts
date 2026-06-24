import { supabase } from '../lib/supabase';

export interface PortfolioItem {
  id: string;
  user_id: string;
  stock_symbol: string;
  stock_name: string;
  quantity: number;
  purchase_price: number;
  current_price: number | null;
  purchase_date: string;
  created_at: string;
  updated_at: string;
}

export const portfolioService = {
  /**
   * Get user's portfolio
   */
  async getUserPortfolio(userId: string) {
    try {
      const { data, error } = await supabase
        .from('user_portfolio')
        .select('*')
        .eq('user_id', userId)
        .order('purchase_date', { ascending: false });

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      return { success: false, error: 'Failed to fetch portfolio' };
    }
  },

  /**
   * Add stock to portfolio
   */
  async addToPortfolio(
    userId: string,
    stockSymbol: string,
    stockName: string,
    quantity: number,
    purchasePrice: number
  ) {
    try {
      const { data, error } = await supabase
        .from('user_portfolio')
        .insert({
          user_id: userId,
          stock_symbol: stockSymbol,
          stock_name: stockName,
          quantity,
          purchase_price: purchasePrice,
          current_price: purchasePrice,
        })
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error adding to portfolio:', error);
      return { success: false, error: 'Failed to add to portfolio' };
    }
  },

  /**
   * Update portfolio item
   */
  async updatePortfolioItem(itemId: string, updates: Partial<PortfolioItem>) {
    try {
      const { data, error } = await supabase
        .from('user_portfolio')
        .update(updates)
        .eq('id', itemId)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      console.error('Error updating portfolio item:', error);
      return { success: false, error: 'Failed to update portfolio item' };
    }
  },

  /**
   * Delete portfolio item
   */
  async deletePortfolioItem(itemId: string) {
    try {
      const { error } = await supabase
        .from('user_portfolio')
        .delete()
        .eq('id', itemId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Error deleting portfolio item:', error);
      return { success: false, error: 'Failed to delete portfolio item' };
    }
  },

  /**
   * Get portfolio summary (total value, profit/loss)
   */
  async getPortfolioSummary(userId: string) {
    try {
      const { data: portfolio, error } = await supabase
        .from('user_portfolio')
        .select('*')
        .eq('user_id', userId);

      if (error) throw error;

      const summary = {
        totalInvestment: 0,
        currentValue: 0,
        totalProfitLoss: 0,
        totalProfitLossPercentage: 0,
      };

      portfolio.forEach(item => {
        const investment = item.quantity * item.purchase_price;
        const currentValue = item.quantity * (item.current_price || item.purchase_price);
        
        summary.totalInvestment += investment;
        summary.currentValue += currentValue;
      });

      summary.totalProfitLoss = summary.currentValue - summary.totalInvestment;
      summary.totalProfitLossPercentage = 
        (summary.totalProfitLoss / summary.totalInvestment) * 100;

      return { success: true, data: summary };
    } catch (error) {
      console.error('Error calculating portfolio summary:', error);
      return { success: false, error: 'Failed to calculate portfolio summary' };
    }
  },
};
