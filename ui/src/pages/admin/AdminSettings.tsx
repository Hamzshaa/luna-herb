import { useState } from "react";
import {
  User,
  Shield,
  BarChart3,
  AlertTriangle,
  Lock,
  Download,
  Plus,
  Trash2,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const users = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@lunaherb.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: "2",
    name: "John Staff",
    email: "john@lunaherb.com",
    role: "Staff",
    status: "Active",
  },
  {
    id: "3",
    name: "Jane Manager",
    email: "jane@lunaherb.com",
    role: "Manager",
    status: "Active",
  },
];

const permissions = [
  {
    id: "products",
    name: "Products Management",
    description: "Add, edit, delete products",
  },
  {
    id: "orders",
    name: "Orders Management",
    description: "View and manage orders",
  },
  { id: "inventory", name: "Inventory", description: "Manage stock levels" },
  {
    id: "messages",
    name: "Messages",
    description: "View and respond to messages",
  },
  {
    id: "content",
    name: "Content",
    description: "Manage FAQs and testimonials",
  },
  {
    id: "reports",
    name: "Reports",
    description: "Access sales and inventory reports",
  },
  { id: "settings", name: "Settings", description: "Access admin settings" },
];

const AdminSettings = () => {
  const { toast } = useToast();
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [resetPassword, setResetPassword] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const handleAddUser = () => {
    toast({
      title: "User added!",
      description: "The user has been added successfully.",
    });
    setAddUserOpen(false);
  };

  const handleExport = (type: string) => {
    toast({
      title: "Export started",
      description: `Your ${type} report is being generated.`,
    });
  };

  const handleFactoryReset = () => {
    if (resetPassword !== "CONFIRM") {
      toast({
        title: "Error",
        description: "Please type CONFIRM to proceed.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Factory Reset Complete",
      description: "The platform has been reset.",
    });
    setResetDialogOpen(false);
    setResetPassword("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage users, reports, and system settings
        </p>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="grid w-full max-w-lg grid-cols-3">
          <TabsTrigger value="users" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Users
          </TabsTrigger>
          <TabsTrigger value="reports" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Reports
          </TabsTrigger>
          <TabsTrigger value="reset" className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Reset
          </TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="font-display text-xl font-semibold">
              User Management
            </h2>
            <Dialog open={addUserOpen} onOpenChange={setAddUserOpen}>
              <DialogTrigger asChild>
                <Button className="btn-golden">
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-display">
                    Add New User
                  </DialogTitle>
                  <DialogDescription>
                    Create a new user account with specific permissions.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Full Name
                      </label>
                      <Input placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Email
                      </label>
                      <Input type="email" placeholder="john@lunaherb.com" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Role
                    </label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="staff">Staff</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Permissions
                    </label>
                    <div className="space-y-3 max-h-48 overflow-y-auto">
                      {permissions.map((perm) => (
                        <div key={perm.id} className="flex items-start gap-3">
                          <Checkbox
                            id={perm.id}
                            checked={selectedPermissions.includes(perm.id)}
                            onCheckedChange={(checked) => {
                              setSelectedPermissions((prev) =>
                                checked
                                  ? [...prev, perm.id]
                                  : prev.filter((p) => p !== perm.id)
                              );
                            }}
                          />
                          <div className="grid gap-1.5 leading-none">
                            <label
                              htmlFor={perm.id}
                              className="text-sm font-medium cursor-pointer"
                            >
                              {perm.name}
                            </label>
                            <p className="text-xs text-muted-foreground">
                              {perm.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setAddUserOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleAddUser} className="btn-golden">
                      Add User
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="border-border/50">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-primary/10 text-primary">
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <h2 className="font-display text-xl font-semibold">
            Reports & Analytics
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-display">Sales Report</CardTitle>
                <CardDescription>
                  Download detailed sales analytics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Start Date
                    </label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      End Date
                    </label>
                    <Input type="date" />
                  </div>
                </div>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Product Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="powder">Powder</SelectItem>
                    <SelectItem value="tea">Tea</SelectItem>
                    <SelectItem value="supplements">Supplements</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => handleExport("sales Excel")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Excel
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleExport("sales PDF")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-display">Inventory Report</CardTitle>
                <CardDescription>
                  Stock levels and movement analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Start Date
                    </label>
                    <Input type="date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      End Date
                    </label>
                    <Input type="date" />
                  </div>
                </div>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Report Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Full Inventory</SelectItem>
                    <SelectItem value="low">Low Stock Only</SelectItem>
                    <SelectItem value="out">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => handleExport("inventory Excel")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Excel
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleExport("inventory PDF")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Factory Reset Tab */}
        <TabsContent value="reset" className="space-y-6">
          <Card className="border-destructive/50">
            <CardHeader>
              <CardTitle className="font-display text-destructive flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Danger Zone
              </CardTitle>
              <CardDescription>
                These actions are irreversible. Please proceed with caution.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border border-destructive/30 rounded-lg bg-destructive/5 space-y-4">
                <div>
                  <h3 className="font-medium">Factory Reset</h3>
                  <p className="text-sm text-muted-foreground">
                    Reset the entire platform to its default state. This will
                    delete all data including products, orders, users, and
                    settings.
                  </p>
                </div>
                <Dialog
                  open={resetDialogOpen}
                  onOpenChange={setResetDialogOpen}
                >
                  <DialogTrigger asChild>
                    <Button variant="destructive">
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Factory Reset
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="font-display text-destructive">
                        Confirm Factory Reset
                      </DialogTitle>
                      <DialogDescription>
                        This action cannot be undone. All data will be
                        permanently deleted.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="p-4 bg-destructive/10 rounded-lg border border-destructive/30">
                        <p className="text-sm font-medium text-destructive">
                          ⚠️ Warning: This will delete:
                        </p>
                        <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc list-inside">
                          <li>All products and inventory data</li>
                          <li>All orders and customer data</li>
                          <li>All user accounts (except root admin)</li>
                          <li>All content (FAQs, testimonials)</li>
                        </ul>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          Type <span className="font-bold">CONFIRM</span> to
                          proceed
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Type CONFIRM"
                            className="pl-10"
                            value={resetPassword}
                            onChange={(e) => setResetPassword(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          onClick={() => setResetDialogOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={handleFactoryReset}
                        >
                          Reset Platform
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminSettings;
