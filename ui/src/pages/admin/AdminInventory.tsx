import { AlertTriangle, Package } from 'lucide-react';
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
import { Progress } from '@/components/ui/progress';
import { products } from '@/data/products';

const AdminInventory = () => {
  const lowStockProducts = products.filter((p) => p.stock < 15);
  const outOfStockProducts = products.filter((p) => p.stock === 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Inventory</h1>
        <p className="text-muted-foreground">Monitor stock levels and alerts</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-3xl font-bold">{products.length}</p>
              </div>
              <Package className="w-10 h-10 text-primary opacity-50" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 border-accent/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
                <p className="text-3xl font-bold text-accent">{lowStockProducts.length}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-accent opacity-50" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50 border-destructive/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-3xl font-bold text-destructive">{outOfStockProducts.length}</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-destructive opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {lowStockProducts.length > 0 && (
        <Card className="border-accent/50">
          <CardHeader>
            <CardTitle className="font-display flex items-center gap-2 text-accent">
              <AlertTriangle className="w-5 h-5" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className={`p-4 rounded-lg border ${
                    product.stock === 0
                      ? 'border-destructive/50 bg-destructive/5'
                      : 'border-accent/50 bg-accent/5'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm line-clamp-1">{product.name}</p>
                      <p
                        className={`text-lg font-bold ${
                          product.stock === 0 ? 'text-destructive' : 'text-accent'
                        }`}
                      >
                        {product.stock === 0 ? 'Out of Stock' : `${product.stock} left`}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Full Inventory Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-display">All Products</CardTitle>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Stock Level</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const stockPercentage = Math.min((product.stock / 100) * 100, 100);
              const isLow = product.stock < 15 && product.stock > 0;
              const isOut = product.stock === 0;

              return (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{product.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <span
                      className={`font-semibold ${
                        isOut ? 'text-destructive' : isLow ? 'text-accent' : ''
                      }`}
                    >
                      {product.stock}
                    </span>
                  </TableCell>
                  <TableCell className="w-40">
                    <Progress
                      value={stockPercentage}
                      className={`h-2 ${
                        isOut
                          ? '[&>div]:bg-destructive'
                          : isLow
                          ? '[&>div]:bg-accent'
                          : '[&>div]:bg-primary'
                      }`}
                    />
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={
                        isOut
                          ? 'bg-destructive/10 text-destructive'
                          : isLow
                          ? 'bg-accent/20 text-accent-foreground'
                          : 'bg-primary/10 text-primary'
                      }
                    >
                      {isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'In Stock'}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default AdminInventory;
