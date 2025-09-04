import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface ActivityItem {
  id: string
  user: string
  action: string
  service: string
  status: "completed" | "processing" | "pending" | "cancelled"
  amount: number
  timestamp: string
}

const mockActivity: ActivityItem[] = [
  {
    id: "1",
    user: "John D.",
    action: "Order placed",
    service: "Instagram Followers",
    status: "processing",
    amount: 25.99,
    timestamp: "2 minutes ago"
  },
  {
    id: "2", 
    user: "Sarah M.",
    action: "Order completed",
    service: "YouTube Views",
    status: "completed",
    amount: 15.50,
    timestamp: "5 minutes ago"
  },
  {
    id: "3",
    user: "Mike R.",
    action: "Funds added",
    service: "Wallet Top-up",
    status: "completed", 
    amount: 100.00,
    timestamp: "12 minutes ago"
  },
  {
    id: "4",
    user: "Lisa K.",
    action: "Order placed",
    service: "TikTok Likes",
    status: "pending",
    amount: 8.99,
    timestamp: "18 minutes ago"
  },
  {
    id: "5",
    user: "David L.",
    action: "Order cancelled",
    service: "Facebook Fans",
    status: "cancelled",
    amount: 45.00,
    timestamp: "25 minutes ago"
  }
]

export const RecentActivity = () => {
  const getStatusBadge = (status: ActivityItem["status"]) => {
    const variants = {
      completed: "default",
      processing: "secondary", 
      pending: "outline",
      cancelled: "destructive"
    } as const

    const colors = {
      completed: "bg-success/10 text-success border-success/20",
      processing: "bg-primary/10 text-primary border-primary/20",
      pending: "bg-warning/10 text-warning border-warning/20", 
      cancelled: "bg-destructive/10 text-destructive border-destructive/20"
    }

    return (
      <Badge className={colors[status]}>
        {status}
      </Badge>
    )
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockActivity.map((item) => (
            <div key={item.id} className="flex items-center space-x-4 rounded-lg border border-border/50 p-4 hover-lift">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {item.user.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium leading-none">{item.user}</p>
                  <p className="text-xs text-muted-foreground">{item.timestamp}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {item.action} • {item.service}
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">${item.amount.toFixed(2)}</span>
                    {getStatusBadge(item.status)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}