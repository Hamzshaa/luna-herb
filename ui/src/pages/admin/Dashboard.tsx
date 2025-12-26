import { Package, ShoppingCart, Users, DollarSign, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const stats = [
  {
    title: 'Total Revenue',
    value: '$12,345',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
  },
  {
    title: 'Orders',
    value: '156',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingCart,
  },
  {
    title: 'Products',
    value: '48',
    change: '+3',
    trend: 'up',
    icon: Package,
  },
  {
    title: 'Customers',
    value: '2,345',
    change: '+18.7%',
    trend: 'up',
    icon: Users,
  },
];

const recentOrders = [
  { id: '#ORD-001', customer: 'Sarah M.', total: '$89.99', status: 'Delivered', date: '2 hours ago' },
  { id: '#ORD-002', customer: 'James R.', total: '$134.50', status: 'Shipped', date: '5 hours ago' },
  { id: '#ORD-003', customer: 'Emily C.', total: '$56.00', status: 'Processing', date: '1 day ago' },
  { id: '#ORD-004', customer: 'Michael T.', total: '$212.00', status: 'Pending', date: '1 day ago' },
  { id: '#ORD-005', customer: 'Anna K.', total: '$78.99', status: 'Delivered', date: '2 days ago' },
];

const lowStockItems = [
  { name: 'Moringa Capsules (120 ct)', stock: 5, threshold: 10 },
  { name: 'Moringa + Turmeric Blend', stock: 8, threshold: 15 },
  { name: 'Moringa Detox Tea', stock: 0, threshold: 10 },
];

const statusColors: Record<string, string> = {
  Delivered: 'bg-primary/10 text-primary',
  Shipped: 'bg-blue-500/10 text-blue-600',
  Processing: 'bg-accent/20 text-accent-foreground',
  Pending: 'bg-muted text-muted-foreground',
};

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-primary" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    )}
                    <span className={`text-sm ${stat.trend === 'up' ? 'text-primary' : 'text-destructive'}`}>
                      {stat.change}
                    </span>
                    <span className="text-xs text-muted-foreground">vs last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <Card className="lg:col-span-2 border-border/50">
          <CardHeader>
            <CardTitle className="font-display">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{order.total}</p>
                    <Badge variant="secondary" className={statusColors[order.status]}>
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alert */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-accent" />
              Low Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockItems.map((item, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg border ${
                    item.stock === 0
                      ? 'border-destructive/50 bg-destructive/5'
                      : 'border-accent/50 bg-accent/5'
                  }`}
                >
                  <p className="font-medium text-sm">{item.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-sm font-bold ${item.stock === 0 ? 'text-destructive' : 'text-accent'}`}>
                      {item.stock === 0 ? 'Out of Stock' : `${item.stock} left`}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Min: {item.threshold}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
