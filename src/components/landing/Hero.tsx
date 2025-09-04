import { ArrowRight, BarChart3, Shield, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export const Hero = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg hero-gradient animate-glow"></div>
              <span className="text-2xl font-bold">DripPanel</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost">Features</Button>
              <Button variant="ghost">Pricing</Button>
              <Button variant="outline">Login</Button>
              <Button className="primary-gradient hover-glow">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="hero-gradient bg-clip-text text-transparent">
                Grow Your Social
              </span>
              <br />
              Media Presence
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Professional social media marketing services with advanced automation, 
              real-time analytics, and guaranteed results. Boost your followers, 
              likes, and engagement across all platforms.
            </p>
          </div>
          
          <div className="flex items-center justify-center space-x-4">
            <Button size="lg" className="primary-gradient hover-glow text-lg px-8 py-6">
              Start Growing Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              View Services
            </Button>
          </div>

          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground pt-8">
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>100% Safe & Secure</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span>Instant Delivery</span>
            </div>
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Real-Time Analytics</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Cards */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="glass-card hover-lift border-primary/20">
            <CardContent className="p-8 text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Get results within minutes. Our automated system ensures rapid delivery 
                of all services with real-time tracking.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift border-success/20">
            <CardContent className="p-8 text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-success" />
              </div>
              <h3 className="text-xl font-semibold">100% Secure</h3>
              <p className="text-muted-foreground">
                Your account safety is our priority. All services are delivered 
                through secure methods with money-back guarantee.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card hover-lift border-accent/20">
            <CardContent className="p-8 text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <BarChart3 className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Advanced Analytics</h3>
              <p className="text-muted-foreground">
                Track your progress with detailed analytics, order history, 
                and performance insights in real-time.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="h-6 w-6 rounded hero-gradient"></div>
              <span className="text-lg font-semibold">DripPanel</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional social media growth services. Safe, fast, and reliable.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}