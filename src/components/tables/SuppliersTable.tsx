import { MoreHorizontal, Eye, Edit, Trash2, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';

const suppliersData = [
  { 
    id: 'SUP-001', 
    name: 'Tech Supplies Co', 
    contact: 'John Smith', 
    email: 'john@techsupplies.com',
    phone: '+1 (555) 123-4567',
    status: 'active',
    orders: 24,
    totalValue: 125400
  },
  { 
    id: 'SUP-002', 
    name: 'Office Materials Ltd', 
    contact: 'Sarah Johnson', 
    email: 'sarah@officematerials.com',
    phone: '+1 (555) 234-5678',
    status: 'active',
    orders: 18,
    totalValue: 89300
  },
  { 
    id: 'SUP-003', 
    name: 'Industrial Parts Inc', 
    contact: 'Mike Wilson', 
    email: 'mike@industrialparts.com',
    phone: '+1 (555) 345-6789',
    status: 'inactive',
    orders: 12,
    totalValue: 67800
  },
  { 
    id: 'SUP-004', 
    name: 'Digital Solutions', 
    contact: 'Emma Davis', 
    email: 'emma@digitalsolutions.com',
    phone: '+1 (555) 456-7890',
    status: 'active',
    orders: 31,
    totalValue: 198500
  }
];

const statusColors = {
  active: 'bg-success/10 text-success',
  inactive: 'bg-gray-100 text-gray-600'
};

export default function SuppliersTable() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <div className="bg-surface rounded-xl border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-text">Suppliers</h3>
        <p className="text-textSecondary text-sm">Manage your supplier relationships</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-background">
            <tr>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Supplier</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Contact</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Orders</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Total Value</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Status</th>
              <th className="text-left py-3 px-6 text-sm font-medium text-textSecondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliersData.map((supplier) => (
              <tr key={supplier.id} className="border-t border-border hover:bg-background/50">
                <td className="py-4 px-6">
                  <div>
                    <div className="text-sm font-medium text-text">{supplier.name}</div>
                    <div className="text-xs text-textSecondary">{supplier.id}</div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div>
                    <div className="text-sm text-text">{supplier.contact}</div>
                    <div className="flex items-center space-x-3 mt-1">
                      <div className="flex items-center space-x-1 text-xs text-textSecondary">
                        <Mail className="w-3 h-3" />
                        <span>{supplier.email}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-textSecondary">
                        <Phone className="w-3 h-3" />
                        <span>{supplier.phone}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6 text-sm text-text">{supplier.orders}</td>
                <td className="py-4 px-6 text-sm font-medium text-text">${supplier.totalValue.toLocaleString()}</td>
                <td className="py-4 px-6">
                  <span className={clsx(
                    'px-2 py-1 rounded-full text-xs font-medium',
                    statusColors[supplier.status as keyof typeof statusColors]
                  )}>
                    {supplier.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="relative">
                    <button
                      data-name={`supplier-actions-${supplier.id}`}
                      data-description={`Actions for supplier ${supplier.name}`}
                      onClick={() => setActiveDropdown(activeDropdown === supplier.id ? null : supplier.id)}
                      className="p-1 hover:bg-background rounded text-textSecondary hover:text-text"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    
                    {activeDropdown === supplier.id && (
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
