import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Building, TrendingUp, MapPin, Shield, Users, DollarSign } from "lucide-react"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Real Estate Investment - OrientHeight Global Solutions",
  description:
    "Discover premium real estate options that secure your residency and grow your investment portfolio in top global destinations.",
}

const realEstatePrograms = [
  {
    country: "Portugal",
    location: "Lisbon & Porto",
    investment: "€280,000+",
    returns: "4-6% annually",
    benefits: ["Golden Visa eligibility", "EU residency rights", "Strong rental yields", "Capital appreciation"],
    image: "/portugal-golden-visa-residency.jpg",
  },
  {
    country: "Greece",
    location: "Athens & Islands",
    investment: "€250,000+",
    returns: "5-8% annually",
    benefits: ["Lowest EU threshold", "Tourism hotspots", "High rental demand", "Mediterranean lifestyle"],
    image: "/greece-golden-visa-residency.jpg",
  },
  {
    country: "Dubai",
    location: "Premium Districts",
    investment: "$200,000+",
    returns: "6-10% annually",
    benefits: ["Tax-free environment", "High rental yields", "Growing expat community", "Strategic location"],
    image: "/placeholder.svg?key=dubai1",
  },
]

export default function RealEstatePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-background to-card relative overflow-hidden">
          <div className="container mx-auto px-4 lg:px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-6">Real Estate Investment</Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                Premium <span className="text-primary">Real Estate</span> Opportunities
              </h1>
              <p className="text-xl text-muted-foreground mb-8 text-pretty">
                Discover premium real estate options that not only secure your residency but also grow your investment
                portfolio in top global destinations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4">
                  View Properties
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 bg-transparent"
                >
                  Investment Guide
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Invest in <span className="text-primary">Global Real Estate</span>?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Real estate investment through residency programs offers dual benefits: securing your global mobility
                while building wealth.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Building,
                  title: "Residency Qualification",
                  description: "Many properties qualify for Golden Visa and residency by investment programs.",
                },
                {
                  icon: TrendingUp,
                  title: "Capital Appreciation",
                  description: "Benefit from long-term property value growth in prime international markets.",
                },
                {
                  icon: DollarSign,
                  title: "Rental Income",
                  description: "Generate steady rental yields from high-demand locations and tourist destinations.",
                },
                {
                  icon: Shield,
                  title: "Asset Protection",
                  description: "Diversify your portfolio with tangible assets in stable, regulated markets.",
                },
                {
                  icon: MapPin,
                  title: "Prime Locations",
                  description: "Access to premium properties in world-class cities and resort destinations.",
                },
                {
                  icon: Users,
                  title: "Family Benefits",
                  description: "Secure residency rights for your entire family through strategic property investment.",
                },
              ].map((benefit, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="py-20 bg-gradient-to-b from-card/30 to-background">
          <div className="container mx-auto px-4 lg:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Featured <span className="text-primary">Investment Opportunities</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Explore our curated selection of premium real estate investments that qualify for residency programs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {realEstatePrograms.map((program, index) => (
                <Card
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-xl transition-all duration-300 group"
                >
                  <CardHeader>
                    <div className="aspect-video rounded-lg overflow-hidden mb-4">
                      <Image
                        src={program.image || "/placeholder.svg"}
                        alt={`${program.country} real estate`}
                        width={400}
                        height={200}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardTitle className="text-2xl font-bold">{program.country}</CardTitle>
                    <p className="text-primary font-semibold">{program.location}</p>
                    <div className="flex gap-4 text-sm">
                      <Badge variant="secondary">From {program.investment}</Badge>
                      <Badge variant="outline">{program.returns}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      {program.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      View {program.country} Properties
                    </Button>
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
                  Ready to <span className="text-primary">Invest</span> in Your Future?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Our real estate experts will help you find the perfect property that meets both your investment goals
                  and residency requirements.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4">
                    Schedule Property Tour
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 bg-transparent"
                  >
                    Download Investment Guide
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
