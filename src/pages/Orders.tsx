import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Eye, RotateCcw } from "lucide-react";

const Orders = () => {
  const orders = [
    {
      id: "ORD-001",
      service: "Instagram Followers",
      link: "https://instagram.com/user",
      quantity: 1000,
      startCount: 15420,
      remains: 250,
      status: "processing",
      created: "2024-01-15 10:30:00",
      price: "$0.50"
    },
    {
      id: "ORD-002",
      service: "YouTube Views",
      link: "https://youtube.com/watch?v=abc123",
      quantity: 5000,
      startCount: 1250,
      remains: 0,
      status: "completed",
      created: "2024-01-14 15:45:00",
      price: "$6.00"
    },
    {
      id: "ORD-003",
      service: "TikTok Likes",
      link: "https://tiktok.com/@user/video/123",
      quantity: 500,
      startCount: 89,
      remains: 500,
      status: "pending",
      created: "2024-01-16 09:15:00",
      price: "$0.15"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "default";
      case "processing": return "secondary";
      case "pending": return "outline";
      case "canceled": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-muted-foreground">Track and manage your orders</p>
        </div>
        <Button className="primary-gradient hover-glow">
          <Plus className="w-4 h-4 mr-2" />
          New Order
        </Button>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="glass-card">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{order.id}</CardTitle>
                    <p className="text-sm text-muted-foreground">{order.service}</p>
                  </div>
                  <Badge variant={getStatusColor(order.status)}>
                    {order.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Quantity:</span>
                    <p className="font-medium">{order.quantity.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Start Count:</span>
                    <p className="font-medium">{order.startCount.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Remains:</span>
                    <p className="font-medium">{order.remains.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Price:</span>
                    <p className="font-medium">{order.price}</p>
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground text-sm">Link:</span>
                  <p className="text-sm font-mono truncate">{order.link}</p>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">{order.created}</span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    {order.status === "processing" && (
                      <Button size="sm" variant="outline">
                        <RotateCcw className="w-4 h-4 mr-1" />
                        Refill
                      </Button>
                    )}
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

export default Orders;