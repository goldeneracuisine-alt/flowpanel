import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, HelpCircle, FileText, Video } from "lucide-react";
import { useState } from "react";

const Documentation = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    {
      id: "getting-started",
      title: "Getting Started",
      icon: BookOpen,
      articles: [
        { title: "Creating Your Account", type: "article", views: 1250 },
        { title: "First Order Guide", type: "video", views: 890 },
        { title: "Understanding Services", type: "article", views: 720 }
      ]
    },
    {
      id: "orders",
      title: "Orders & Services",
      icon: FileText,
      articles: [
        { title: "How to Place an Order", type: "article", views: 2100 },
        { title: "Order Status Explained", type: "article", views: 1580 },
        { title: "Drip Feed Feature", type: "video", views: 945 },
        { title: "Refund Policy", type: "article", views: 650 }
      ]
    },
    {
      id: "payments",
      title: "Payments & Billing",
      icon: HelpCircle,
      articles: [
        { title: "Adding Funds to Wallet", type: "article", views: 1890 },
        { title: "Payment Methods", type: "article", views: 1200 },
        { title: "Transaction History", type: "video", views: 780 },
        { title: "Payment Issues", type: "article", views: 560 }
      ]
    },
    {
      id: "account",
      title: "Account Management",
      icon: Video,
      articles: [
        { title: "Profile Settings", type: "article", views: 980 },
        { title: "Security Settings", type: "article", views: 750 },
        { title: "API Documentation", type: "article", views: 450 },
        { title: "Account Verification", type: "video", views: 320 }
      ]
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video": return <Video className="w-4 h-4" />;
      case "article": return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "video": return "secondary";
      case "article": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Documentation</h1>
        <p className="text-muted-foreground">Find answers and learn how to use our platform</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search documentation..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {categories.map((category) => (
          <Card key={category.id} className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <category.icon className="w-6 h-6 text-primary" />
                {category.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {category.articles.map((article, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {getTypeIcon(article.type)}
                    <div>
                      <p className="font-medium">{article.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={getTypeColor(article.type)} className="text-xs">
                          {article.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {article.views} views
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Popular Articles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { title: "How to Place an Order", views: 2100, type: "article" },
              { title: "Adding Funds to Wallet", views: 1890, type: "article" },
              { title: "Order Status Explained", views: 1580, type: "article" },
              { title: "Creating Your Account", views: 1250, type: "video" },
              { title: "Payment Methods", views: 1200, type: "article" }
            ].map((article, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {getTypeIcon(article.type)}
                  <div>
                    <p className="font-medium">{article.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={getTypeColor(article.type)} className="text-xs">
                        {article.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {article.views} views
                      </span>
                    </div>
                  </div>
                </div>
                <span className="text-sm font-medium">#{index + 1}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Documentation;