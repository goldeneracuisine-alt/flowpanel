import { Wallet, ShoppingCart, CheckCircle, Clock, ArrowLeft } from "lucide-react"
import { StatsCard } from "@/components/dashboard/StatsCard"
import { RecentActivity } from "@/components/dashboard/RecentActivity"
import { Button } from "@/components/ui/button"

interface DashboardProps {
  onBackToLanding?: () => void
}

export const Dashboard = ({ onBackToLanding }: DashboardProps) => {
  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          {onBackToLanding && (
            <Button variant="ghost" size="sm" onClick={onBackToLanding} className="text-muted-foreground">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Landing
            </Button>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">Export Data</Button>
          <Button className="primary-gradient hover-glow">
            New Order
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Account Balance"
          value="$2,847.50"
          change={{ value: 12.3, label: "from last month" }}
          icon={Wallet}
          variant="success"
        />
        <StatsCard
          title="Active Orders"
          value="24"
          change={{ value: -2.1, label: "from yesterday" }}
          icon={Clock}
          variant="warning"
        />
        <StatsCard
          title="Completed Orders" 
          value="1,247"
          change={{ value: 8.7, label: "from last month" }}
          icon={CheckCircle}
          variant="success"
        />
        <StatsCard
          title="Total Orders"
          value="1,271"
          change={{ value: 5.4, label: "from last month" }}
          icon={ShoppingCart}
        />
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div className="space-y-6">
          <div className="rounded-lg border border-border/50 bg-card p-6 glass-card">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button className="w-full primary-gradient hover-glow" size="lg">
                Place New Order
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                Add Funds
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                View Services
              </Button>
            </div>
          </div>

          <div className="rounded-lg border border-border/50 bg-card p-6 glass-card">
            <h3 className="text-lg font-semibold mb-4">Account Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Account Type</span>
                <span className="text-sm font-medium">Premium</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">API Access</span>
                <span className="text-sm font-medium text-success">Active</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Member Since</span>
                <span className="text-sm font-medium">Jan 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}