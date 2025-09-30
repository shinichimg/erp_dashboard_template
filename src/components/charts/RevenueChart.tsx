import { TrendingUp } from 'lucide-react';

export default function RevenueChart() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const revenue = [245000, 289000, 312000, 278000, 334000, 387000];
  const expenses = [180000, 195000, 210000, 198000, 225000, 248000];
  
  const maxValue = Math.max(...revenue, ...expenses);
  const chartHeight = 180;
  
  return (
    <div className="bg-secondary rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-semibold text-text">Revenue vs Expenses</h3>
          <p className="text-textSecondary text-sm mt-1">Monthly comparison</p>
        </div>
        <div className="flex items-center space-x-2 text-success bg-success/10 px-3 py-1 rounded-full">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">+15.3%</span>
        </div>
      </div>
      
      <div className="space-y-8">
        <div className="flex items-center justify-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <span className="text-textSecondary text-sm">Revenue</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-textSecondary text-sm">Expenses</span>
          </div>
        </div>
        
        <div className="relative px-4">
          <div className="h-48 flex items-end justify-between space-x-4">
            {months.map((month, index) => {
              const revenueHeight = (revenue[index] / maxValue) * chartHeight;
              const expenseHeight = (expenses[index] / maxValue) * chartHeight;
              
              return (
                <div key={month} className="flex-1 flex flex-col items-center space-y-4">
                  <div className="w-full flex justify-center space-x-2 items-end">
                    <div 
                      className="bg-primary rounded-t w-4 transition-all duration-200 hover:opacity-80"
                      style={{ height: `${revenueHeight}px` }}
                    ></div>
                    <div 
                      className="bg-warning rounded-t w-4 transition-all duration-200 hover:opacity-80"
                      style={{ height: `${expenseHeight}px` }}
                    ></div>
                  </div>
                  <span className="text-xs text-textSecondary">{month}</span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              ${(revenue.reduce((a, b) => a + b, 0) / 1000).toFixed(0)}k
            </div>
            <div className="text-sm text-textSecondary">Total Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning mb-1">
              ${(expenses.reduce((a, b) => a + b, 0) / 1000).toFixed(0)}k
            </div>
            <div className="text-sm text-textSecondary">Total Expenses</div>
          </div>
        </div>
      </div>
    </div>
  );
}
