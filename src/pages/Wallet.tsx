import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, CreditCard, Smartphone, Bitcoin, ArrowUpRight, ArrowDownLeft } from "lucide-react";

const Wallet = () => {
  const [amount, setAmount] = useState("");

  const transactions = [
    {
      id: "TXN-001",
      type: "deposit",
      method: "PayPal",
      amount: 50.00,
      status: "completed",
      date: "2024-01-15 14:30:00"
    },
    {
      id: "TXN-002",
      type: "order",
      method: "Balance",
      amount: -5.50,
      status: "completed",
      date: "2024-01-15 12:15:00"
    },
    {
      id: "TXN-003",
      type: "deposit",
      method: "Stripe",
      amount: 25.00,
      status: "pending",
      date: "2024-01-14 16:45:00"
    }
  ];

  const paymentMethods = [
    { id: "paypal", name: "PayPal", icon: CreditCard, fee: "2.9% + $0.30" },
    { id: "stripe", name: "Credit Card", icon: CreditCard, fee: "2.9% + $0.30" },
    { id: "crypto", name: "Cryptocurrency", icon: Bitcoin, fee: "1.5%" },
    { id: "mobile", name: "Mobile Money", icon: Smartphone, fee: "3.5%" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Wallet</h1>
          <p className="text-muted-foreground">Manage your funds and transactions</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="glass-card md:col-span-2">
          <CardHeader>
            <CardTitle>Current Balance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold primary-gradient bg-clip-text text-transparent">
              $127.50
            </div>
            <p className="text-sm text-muted-foreground mt-2">Available for orders</p>
          </CardContent>
        </Card>
        
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Quick Add Funds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              type="number"
              placeholder="Amount ($)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <Button className="w-full primary-gradient hover-glow">
              <Plus className="w-4 h-4 mr-2" />
              Add Funds
            </Button>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="add-funds" className="space-y-4">
        <TabsList>
          <TabsTrigger value="add-funds">Add Funds</TabsTrigger>
          <TabsTrigger value="transactions">Transaction History</TabsTrigger>
        </TabsList>

        <TabsContent value="add-funds" className="space-y-4">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Choose Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {paymentMethods.map((method) => (
                  <Card key={method.id} className="cursor-pointer hover:border-primary transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <method.icon className="w-8 h-8 text-primary" />
                        <div className="flex-1">
                          <h3 className="font-medium">{method.name}</h3>
                          <p className="text-sm text-muted-foreground">Fee: {method.fee}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-4">
          {transactions.map((transaction) => (
            <Card key={transaction.id} className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {transaction.type === "deposit" ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-500" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-500" />
                    )}
                    <div>
                      <p className="font-medium">{transaction.id}</p>
                      <p className="text-sm text-muted-foreground">
                        {transaction.type === "deposit" ? "Deposit" : "Order Payment"} • {transaction.method}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${transaction.amount > 0 ? "text-green-500" : "text-red-500"}`}>
                      {transaction.amount > 0 ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                        {transaction.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{transaction.date}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Wallet;