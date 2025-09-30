import { Package, AlertTriangle } from 'lucide-react';

export default function InventoryChart() {
  const categories = [
    { name: 'Electronics', stock: 1247, lowStock: 23, color: 'bg-blue-500' },
    { name: 'Clothing', stock: 892, lowStock: 45, color: 'bg-green-500' },
    { name: 'Home & Garden', stock: 634, lowStock: 12, color: 'bg-purple-500' },
    { name: 'Sports', stock: 456, lowStock: 8, color: 'bg-orange-500' },
    { name: 'Books', stock: 789, lowStock: 34, color: 'bg-pink-500' }
  ];
  
  const totalStock = categories.reduce((sum, cat) => sum + cat.stock, 0);
  
  return (
    <div className="bg-surface rounded-xl p-6 border border-border shadow-subtle">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text">Inventory Overview</h3>
          <p className="text-textSecondary text-sm">Stock levels by category</p>
        </div>
        <Package className="w-5 h-5 text-textSecondary" />
      </div>
      
      <div className="space-y-4">
        {categories.map((category, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                <span className="text-sm font-medium text-text">{category.name}</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-textSecondary">{category.stock} items</span>
                {category.lowStock > 0 && (
                  <div className="flex items-center space-x-1 text-warning">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs">{category.lowStock} low</span>
                  </div>
                )}
              </div>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${category.color}`}
                style={{ width: `${(category.stock / totalStock) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-textSecondary">Total Items</span>
          <span className="font-semibold text-text">{totalStock.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
