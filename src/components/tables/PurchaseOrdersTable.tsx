import { MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

const purchaseData = [
  { id: 'PO-001', supplier: 'Tech Supplies Co', amount: 25400, status: 'approved', date: '2024-01-15' },
  { id: 'PO-002', supplier: 'Office Materials Ltd', amount: 12300, status: 'pending', date: '2024-01-14' },
  { id: 'PO-003', supplier: 'Industrial Parts Inc', amount: 45600, status: 'received', date: '2024-01-13' },
  { id: 'PO-004', supplier: 'Digital Solutions', amount: 18900, status: 'approved', date: '2024-01-12' },
  { id: 'PO-005', supplier: 'Equipment Rental Co', amount: 32100, status: 'pending', date: '2024-01-11' }
];

const statusColors = {
  approved: 'bg-success/10 text-success',
  pending: 'bg-warning/10 text-warning',
  received: 'bg-blue-100 text-blue-700'
};

export default function PurchaseOrdersTable() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <div className="bg-surface rounded-xl border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-text">Purchase Orders</h3>
        <p className="text-textSecondary text-sm">Recent procurement activities</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-background">
            <tr>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">PO Number</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Supplier</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Amount</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Status</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Date</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {purchaseData.map((purchase) => (
              <tr key={purchase.id} className="border-t border-border hover:bg-background/50">
                <td className="py-4 px-6 text-sm font-medium text-text">{purchase.id}</td>
                <td className="py-4 px-6 text-sm text-text">{purchase.supplier}</td>
                <td className="py-4 px-6 text-sm font-medium text-text">${purchase.amount.toLocaleString()}</td>
                <td className="py-4 px-6">
                  <span className={clsx(
                    'px-2 py-1 rounded-full text-xs font-medium',
                    statusColors[purchase.status as keyof typeof statusColors]
                  )}>
                    {purchase.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-textSecondary">{purchase.date}</td>
                <td className="py-4 px-6">
                  <div className="relative">
                    <button
                      data-name={`purchase-actions-${purchase.id}`}
                      data-description={`Actions for purchase order ${purchase.id}`}
                      onClick={() => setActiveDropdown(activeDropdown === purchase.id ? null : purchase.id)}
                      className="p-1 hover:bg-background rounded text-textSecondary hover:text-text"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    
                    {activeDropdown === purchase.id && (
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
