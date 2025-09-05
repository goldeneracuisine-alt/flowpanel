import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Plus } from "lucide-react";

const Services = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const services = [
    {
      id: 1,
      name: "Instagram Followers",
      category: "Instagram",
      price: "$0.50",
      minQuantity: 100,
      maxQuantity: 10000,
      delivery: "0-1 hours",
      status: "active"
    },
    {
      id: 2,
      name: "YouTube Views",
      category: "YouTube",
      price: "$1.20",
      minQuantity: 1000,
      maxQuantity: 100000,
      delivery: "0-6 hours",
      status: "active"
    },
    {
      id: 3,
      name: "TikTok Likes",
      category: "TikTok",
      price: "$0.30",
      minQuantity: 50,
      maxQuantity: 5000,
      delivery: "1-3 hours",
      status: "maintenance"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Services</h1>
          <p className="text-muted-foreground">Browse and manage available services</p>
        </div>
        <Button className="primary-gradient hover-glow">
          <Plus className="w-4 h-4 mr-2" />
          Add Service
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.id} className="glass-card">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{service.name}</CardTitle>
                <Badge variant={service.status === "active" ? "default" : "secondary"}>
                  {service.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Category:</span>
                  <span className="text-sm">{service.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Price:</span>
                  <span className="text-sm font-medium">{service.price}/1000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Min/Max:</span>
                  <span className="text-sm">{service.minQuantity}-{service.maxQuantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Delivery:</span>
                  <span className="text-sm">{service.delivery}</span>
                </div>
              </div>
              <Button className="w-full primary-gradient">Order Now</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Services;