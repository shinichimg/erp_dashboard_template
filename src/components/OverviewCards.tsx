import { TrendingUp, TrendingDown, Package, DollarSign, ShoppingCart, Users } from 'lucide-react';
import { clsx } from 'clsx';

const cards = [
  {
    title: 'Total Revenue',
    value: '$2,847,392',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-success',
    bgColor: 'bg-success/10'
  },
  {
    title: 'Total Orders',
    value: '1,247',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'text-primary',
    bgColor: 'bg-primary/10'
  },
  {
    title: 'Inventory Value',
    value: '$847,293',
    change: '-2.1%',
    trend: 'down',
    icon: Package,
    color: 'text-warning',
    bgColor: 'bg-warning/10'
  },
  {
    title: 'Active Suppliers',
    value: '156',
    change: '+5.7%',
    trend: 'up',
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  }
];

export default function OverviewCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const TrendIcon = card.trend === 'up' ? TrendingUp : TrendingDown;
        
        return (
          <div key={index} className="bg-surface rounded-xl p-6 border border-border shadow-subtle hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={clsx('p-3 rounded-lg', card.bgColor)}>
                <Icon className={clsx('w-6 h-6', card.color)} />
              </div>
              <div className={clsx(
                'flex items-center space-x-1 text-sm font-medium',
                card.trend === 'up' ? 'text-success' : 'text-error'
              )}>
                <TrendIcon className="w-4 h-4" />
                <span>{card.change}</span>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-text mb-1">{card.value}</h3>
              <p className="text-textSecondary text-sm">{card.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
