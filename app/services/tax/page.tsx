import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Shield, Globe, TrendingUp, Users } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tax Optimization Services - OrientHeight Global Solutions",
  description:
    "Benefit from bespoke tax solutions designed to optimize your financial portfolio, ensure compliance, and maximize wealth within global frameworks.",
}

const taxServices = [
  {
    title: "International Tax Planning",
    description: "Comprehensive tax strategies for global citizens and investors",
    features: ["Multi-jurisdiction planning", "Tax treaty optimization", "Compliance management", "Risk assessment"],
    icon: Globe,
  },
  {
    title: "Residency Tax Optimization",
    description: "Maximize benefits from your new residency or citizenship status",
    features: ["Residency planning", "Tax efficient structures", "Wealth preservation", "Estate planning"],
    icon: Shield,
  },
  {
    title: "Corporate Tax Solutions",
    description: "Business structuring and international corporate tax planning",
    features: ["Corporate structuring", "Transfer pricing", "International expansion", "Compliance support"],
    icon: TrendingUp,
  },
  {
    title: "Wealth Management",
    description: "Holistic approach to preserving and growing your wealth",
    features: ["Investment structuring", "Asset protection", "Succession planning", "Family office services"],
    icon: Users,
  },
]

const taxJurisdictions = [
  {
    country: "Singapore",
    benefits: ["0% capital gains tax", "Territorial tax system", "Extensive treaty network", "Political stability"],
    description: "Asia's premier financial hub with favorable tax policies for residents and businesses.",
  },
  {
    country: "UAE",
    benefits: ["0% personal income tax", "0% capital gains tax", "No inheritance tax", "Strategic location"],
    description: "Tax-free environment with world-class infrastructure and business opportunities.",
  },
  {
    country: "Monaco",
    benefits: ["0% personal income tax", "No inheritance tax", "Privacy protection", "Luxury lifestyle"],
    description: "European tax haven offering complete tax exemption for residents.",
  },
  {
    country: "Switzerland",
    benefits: ["Favorable tax rates", "Lump sum taxation", "Banking privacy", "Political stability"],
    description: "Traditional wealth management center with sophisticated tax planning opportunities.",
  },
]

export default function TaxPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background to-card relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-6">Tax Optimization Services</Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                Maximize Your <span className="text-primary">Wealth</span> Legally
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Benefit from our bespoke tax solutions designed to optimize your financial portfolio, ensure compliance,
                and maximize wealth within global frameworks.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4">
                  Get Tax Assessment
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 bg-transparent"
                >
                  Download Tax Guide
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our <span className="text-primary">Tax Services</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive tax optimization solutions tailored to your unique circumstances and global lifestyle.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {taxServices.map((service, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all duration-300"
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Tax Jurisdictions Section */}
        <section className="py-20 bg-gradient-to-b from-card/30 to-background">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Favorable <span className="text-primary">Tax Jurisdictions</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Explore tax-efficient jurisdictions that can significantly reduce your global tax burden while
                maintaining compliance.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {taxJurisdictions.map((jurisdiction, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-xl transition-all duration-300"
                >
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold">{jurisdiction.country}</CardTitle>
                    <p className="text-muted-foreground">{jurisdiction.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {jurisdiction.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      Learn About {jurisdiction.country}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Tax <span className="text-primary">Optimization Process</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A systematic approach to analyzing your situation and implementing the most effective tax strategies.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Assessment",
                  description: "Comprehensive analysis of your current tax situation and financial goals.",
                },
                {
                  step: "02",
                  title: "Strategy",
                  description: "Development of customized tax optimization strategies tailored to your needs.",
                },
                {
                  step: "03",
                  title: "Implementation",
                  description: "Execution of tax planning strategies with full compliance and documentation.",
                },
                {
                  step: "04",
                  title: "Monitoring",
                  description: "Ongoing review and adjustment of strategies to maintain optimal tax efficiency.",
                },
              ].map((step, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50 text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-primary font-bold text-lg">{step.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-6">
            <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Ready to <span className="text-primary">Optimize</span> Your Taxes?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Our tax experts will analyze your situation and develop a comprehensive strategy to minimize your
                  global tax burden legally and ethically.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4">
                    Schedule Tax Consultation
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 bg-transparent"
                  >
                    Download Tax Planning Guide
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
