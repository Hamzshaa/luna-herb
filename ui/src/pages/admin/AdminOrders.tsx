import { useState, useMemo } from 'react';
import { Search, Eye, MoreHorizontal, Package, Truck, CheckCircle, Clock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { parsePhoneNumber } from 'react-phone-number-input';
import type { Country } from 'react-phone-number-input';

const orders = [
  {
    id: '#ORD-001',
    customer: 'Sarah Mitchell',
    email: 'sarah@example.com',
    phone: '+12025551234',
    items: [
      { name: 'Organic Moringa Powder', qty: 2, price: 24.99 },
      { name: 'Moringa Herbal Tea', qty: 1, price: 18.99 },
    ],
    total: 68.97,
    status: 'Delivered',
    date: '2024-01-15',
    address: '123 Main St, New York, NY 10001',
  },
  {
    id: '#ORD-002',
    customer: 'James Rodriguez',
    email: 'james@example.com',
    phone: '+5215551234567',
    items: [
      { name: 'Moringa Capsules (120 ct)', qty: 1, price: 34.99 },
      { name: 'Moringa + Turmeric Blend', qty: 2, price: 29.99 },
    ],
    total: 94.97,
    status: 'Shipped',
    date: '2024-01-14',
    address: '456 Oak Ave, Los Angeles, CA 90001',
  },
  {
    id: '#ORD-003',
    customer: 'Emily Chen',
    email: 'emily@example.com',
    phone: '+8613812345678',
    items: [{ name: 'Moringa Herbal Tea', qty: 3, price: 18.99 }],
    total: 56.97,
    status: 'Processing',
    date: '2024-01-14',
    address: '789 Pine Rd, Chicago, IL 60601',
  },
  {
    id: '#ORD-004',
    customer: 'Michael Thompson',
    email: 'michael@example.com',
    phone: '+251911234567',
    items: [
      { name: 'Organic Moringa Powder', qty: 1, price: 24.99 },
      { name: 'Moringa Oil - Cold Pressed', qty: 1, price: 28.99 },
    ],
    total: 53.98,
    status: 'Pending',
    date: '2024-01-13',
    address: '321 Elm St, Houston, TX 77001',
  },
];

const statusConfig: Record<string, { color: string; icon: typeof Clock }> = {
  Pending: { color: 'bg-muted text-muted-foreground', icon: Clock },
  Processing: { color: 'bg-accent/20 text-accent-foreground', icon: Package },
  Shipped: { color: 'bg-blue-500/10 text-blue-600', icon: Truck },
  Delivered: { color: 'bg-primary/10 text-primary', icon: CheckCircle },
};

// Helper function to get country code from phone number
const getCountryFromPhone = (phone: string): Country | undefined => {
  try {
    const phoneNumber = parsePhoneNumber(phone);
    return phoneNumber?.country;
  } catch {
    return undefined;
  }
};

// Get country name from country code
const getCountryName = (countryCode: Country): string => {
  const countryNames: Record<Country, string> = {
    US: 'United States',
    MX: 'Mexico',
    CN: 'China',
    ET: 'Ethiopia',
    GB: 'United Kingdom',
    CA: 'Canada',
    AU: 'Australia',
    DE: 'Germany',
    FR: 'France',
    IT: 'Italy',
    ES: 'Spain',
    BR: 'Brazil',
    IN: 'India',
    JP: 'Japan',
    KR: 'South Korea',
    RU: 'Russia',
    SA: 'Saudi Arabia',
    AE: 'United Arab Emirates',
    ZA: 'South Africa',
    NG: 'Nigeria',
    KE: 'Kenya',
    EG: 'Egypt',
    // Add more as needed
  } as Record<Country, string>;
  
  return countryNames[countryCode] || countryCode;
};

const AdminOrders = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);
  const { toast } = useToast();

  // Get unique countries from orders
  const availableCountries = useMemo(() => {
    const countrySet = new Set<Country>();
    orders.forEach((order) => {
      const country = getCountryFromPhone(order.phone);
      if (country) {
        countrySet.add(country);
      }
    });
    return Array.from(countrySet).sort();
  }, []);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    // Filter by country
    const orderCountry = getCountryFromPhone(order.phone);
    const matchesCountry = countryFilter === 'all' || orderCountry === countryFilter;
    
    return matchesSearch && matchesStatus && matchesCountry;
  });

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    toast({
      title: 'Status Updated',
      description: `Order ${orderId} is now ${newStatus}`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Orders</h1>
        <p className="text-muted-foreground">Manage and track customer orders</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Pending', count: 1, color: 'text-muted-foreground' },
          { label: 'Processing', count: 1, color: 'text-accent' },
          { label: 'Shipped', count: 1, color: 'text-blue-600' },
          { label: 'Delivered', count: 1, color: 'text-primary' },
        ].map((stat, i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.count}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Processing">Processing</SelectItem>
                <SelectItem value="Shipped">Shipped</SelectItem>
                <SelectItem value="Delivered">Delivered</SelectItem>
              </SelectContent>
            </Select>
            <Select value={countryFilter} onValueChange={setCountryFilter}>
              <SelectTrigger className="w-[180px]">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <SelectValue placeholder="Country" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {availableCountries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {getCountryName(country)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card className="border-border/50">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => {
              const StatusIcon = statusConfig[order.status].icon;
              return (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-sm text-muted-foreground">{order.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{order.items.length} item(s)</TableCell>
                  <TableCell className="font-semibold">${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge className={statusConfig[order.status].color}>
                      <StatusIcon className="w-3 h-3 mr-1" />
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{order.date}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedOrder(order)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate(order.id, 'Processing')}>
                          <Package className="w-4 h-4 mr-2" />
                          Mark Processing
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate(order.id, 'Shipped')}>
                          <Truck className="w-4 h-4 mr-2" />
                          Mark Shipped
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate(order.id, 'Delivered')}>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Delivered
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      {/* Order Details Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">Order {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Customer</p>
                  <p className="font-medium">{selectedOrder.customer}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{selectedOrder.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedOrder.phone}</p>
                  {getCountryFromPhone(selectedOrder.phone) && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {getCountryName(getCountryFromPhone(selectedOrder.phone)!)}
                    </p>
                  )}
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Shipping Address</p>
                  <p className="font-medium">{selectedOrder.address}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Order Items</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between p-2 bg-muted/30 rounded-lg">
                      <span>
                        {item.name} × {item.qty}
                      </span>
                      <span className="font-medium">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-xl font-bold text-primary">
                  ${selectedOrder.total.toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminOrders;
