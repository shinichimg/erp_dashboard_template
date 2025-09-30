import { MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

const salesData = [
  { id: 'ORD-001', customer: 'Acme Corp', amount: 12450, status: 'completed', date: '2024-01-15' },
  { id: 'ORD-002', customer: 'TechStart Inc', amount: 8900, status: 'pending', date: '2024-01-14' },
  { id: 'ORD-003', customer: 'Global Solutions', amount: 15600, status: 'completed', date: '2024-01-13' },
  { id: 'ORD-004', customer: 'Innovation Labs', amount: 7200, status: 'processing', date: '2024-01-12' },
  { id: 'ORD-005', customer: 'Future Systems', amount: 9800, status: 'completed', date: '2024-01-11' }
];

const statusColors = {
  completed: 'bg-success/10 text-success',
  pending: 'bg-warning/10 text-warning',
  processing: 'bg-blue-100 text-blue-700'
};

export default function SalesTable() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <div className="bg-surface rounded-xl border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-text">Recent Sales</h3>
        <p className="text-textSecondary text-sm">Latest customer orders</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-background">
            <tr>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Order ID</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Customer</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Amount</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Status</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Date</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {salesData.map((sale) => (
              <tr key={sale.id} className="border-t border-border hover:bg-background/50">
                <td className="py-4 px-6 text-sm font-medium text-text">{sale.id}</td>
                <td className="py-4 px-6 text-sm text-text">{sale.customer}</td>
                <td className="py-4 px-6 text-sm font-medium text-text">${sale.amount.toLocaleString()}</td>
                <td className="py-4 px-6">
                  <span className={clsx(
                    'px-2 py-1 rounded-full text-xs font-medium',
                    statusColors[sale.status as keyof typeof statusColors]
                  )}>
                    {sale.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-textSecondary">{sale.date}</td>
                <td className="py-4 px-6">
                  <div className="relative">
                    <button
                      data-name={`sales-actions-${sale.id}`}
                      data-description={`Actions for order ${sale.id}`}
                      onClick={() => setActiveDropdown(activeDropdown === sale.id ? null : sale.id)}
                      className="p-1 hover:bg-background rounded text-textSecondary hover:text-text"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    
                    {activeDropdown === sale.id && (
                      <div className="absolute right-0 top-8 bg-surface border border-border rounded-lg shadow-lg py-1 z-10 min-w-[120px]">
                        <button className="w-full px-3 py-2 text-left text-sm hover:bg-background flex items-center space-x-2">
                          <Eye className="w-4 h-4" />
                          <span>View</span>
                        </button>
                        <button className="w-full px-3 py-2 text-left text-sm hover:bg-background flex items-center space-x-2">
                          <Edit className="w-4 h-4" />
                          <span>Edit</span>
                        </button>
                        <button className="w-full px-3 py-2 text-left text-sm hover:bg-background flex items-center space-x-2 text-error">
                          <Trash2 className="w-4 h-4" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
