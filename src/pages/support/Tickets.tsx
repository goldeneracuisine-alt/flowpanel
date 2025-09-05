import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus, MessageCircle, Clock, CheckCircle } from "lucide-react";

const Tickets = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const tickets = [
    {
      id: "TKT-001",
      subject: "Order not delivered",
      status: "open",
      priority: "high",
      user: "john@example.com",
      created: "2024-01-15 10:30:00",
      lastReply: "2024-01-15 14:22:00",
      messages: 3
    },
    {
      id: "TKT-002",
      subject: "Payment issue with PayPal",
      status: "pending",
      priority: "medium",
      user: "jane@example.com",
      created: "2024-01-14 16:45:00",
      lastReply: "2024-01-15 09:15:00",
      messages: 5
    },
    {
      id: "TKT-003",
      subject: "Account verification problem",
      status: "closed",
      priority: "low",
      user: "mike@example.com",
      created: "2024-01-13 12:20:00",
      lastReply: "2024-01-14 10:30:00",
      messages: 2
    },
    {
      id: "TKT-004",
      subject: "Refund request for order #123",
      status: "open",
      priority: "high",
      user: "sarah@example.com",
      created: "2024-01-16 09:15:00",
      lastReply: "2024-01-16 09:15:00",
      messages: 1
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "destructive";
      case "pending": return "secondary";
      case "closed": return "default";
      default: return "outline";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "secondary";
      case "low": return "outline";
      default: return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open": return <MessageCircle className="w-4 h-4" />;
      case "pending": return <Clock className="w-4 h-4" />;
      case "closed": return <CheckCircle className="w-4 h-4" />;
      default: return <MessageCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Support Tickets</h1>
          <p className="text-muted-foreground">Manage customer support requests</p>
        </div>
        <Button className="primary-gradient hover-glow">
          <Plus className="w-4 h-4 mr-2" />
          New Ticket
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tickets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Tickets</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id} className="glass-card hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                      {getStatusIcon(ticket.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{ticket.id}</h3>
                        <Badge variant={getStatusColor(ticket.status)}>
                          {ticket.status}
                        </Badge>
                        <Badge variant={getPriorityColor(ticket.priority)}>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <p className="text-lg mb-1">{ticket.subject}</p>
                      <p className="text-sm text-muted-foreground">From: {ticket.user}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MessageCircle className="w-4 h-4" />
                      {ticket.messages} messages
                    </div>
                    <p className="text-xs text-muted-foreground">Created: {ticket.created}</p>
                    <p className="text-xs text-muted-foreground">Last reply: {ticket.lastReply}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="open" className="space-y-4">
          {tickets.filter(ticket => ticket.status === "open").map((ticket) => (
            <Card key={ticket.id} className="glass-card hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                      {getStatusIcon(ticket.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{ticket.id}</h3>
                        <Badge variant={getStatusColor(ticket.status)}>
                          {ticket.status}
                        </Badge>
                        <Badge variant={getPriorityColor(ticket.priority)}>
                          {ticket.priority}
                        </Badge>
                      </div>
                      <p className="text-lg mb-1">{ticket.subject}</p>
                      <p className="text-sm text-muted-foreground">From: {ticket.user}</p>
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MessageCircle className="w-4 h-4" />
                      {ticket.messages} messages
                    </div>
                    <p className="text-xs text-muted-foreground">Created: {ticket.created}</p>
                    <p className="text-xs text-muted-foreground">Last reply: {ticket.lastReply}</p>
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

export default Tickets;