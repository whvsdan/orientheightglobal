import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { Shield, Lock, Eye, Users, FileText, Globe, Mail } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="py-20 bg-gradient-to-b from-background to-card/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Privacy & Security
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground text-pretty">Last Updated: March 2024</p>
          </div>

          <div className="prose prose-lg max-w-none">
            {/* Introduction */}
            <div className="bg-card rounded-2xl p-8 mb-8 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    At Orientheight, we recognize that privacy is paramount, particularly for our distinguished
                    clientele seeking global mobility solutions. We have crafted this Privacy Policy with meticulous
                    attention to detail, ensuring complete transparency about how we handle your personal information
                    throughout your investment migration journey.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    This Privacy Policy outlines our commitment to protecting your data with the same level of
                    excellence and discretion that defines all our services. It explains how we collect, use, and
                    safeguard your information, and details the rights you maintain over your personal data.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    This Policy governs all interactions with Orientheight, including:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-4">
                    <li>
                      Your engagement with our digital platforms, including our website, microsites, and social media
                      presence
                    </li>
                    <li>Our communications across all channels</li>
                    <li>The provision of our premium citizenship and residency by investment services</li>
                    <li>Your participation in our exclusive events and programs</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Personal Information We Collect */}
            <div className="bg-card rounded-2xl p-8 mb-8 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Personal Information We Collect</h2>

                  <h3 className="text-xl font-semibold mb-3 mt-6">When You Visit Our Digital Platforms</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We gather information that enables us to provide a personalized, seamless experience for discerning
                    individuals exploring global citizenship and residency options:
                  </p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Information You Provide Directly:</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Contact details including your name, email address, and telephone number</li>
                        <li>Communication preferences and investment interests</li>
                        <li>Inquiries submitted through our digital platforms</li>
                        <li>Testimonials or referrals you choose to share</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Information Collected Automatically:</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Technical data such as device specifications, browser type, and IP address</li>
                        <li>Navigation patterns and interaction with our content</li>
                        <li>Geographical location data (when permitted)</li>
                        <li>Preference indicators based on your browsing behavior</li>
                      </ul>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-3 mt-6">When You Engage Our Services</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    The provision of our bespoke citizenship and residency by investment services necessitates
                    comprehensive information to ensure compliance with international regulations and to deliver
                    tailored solutions:
                  </p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Personal Identifiers:</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Full legal name and contact information</li>
                        <li>Passport details and citizenship status</li>
                        <li>Date and place of birth</li>
                        <li>Residential history and current address</li>
                        <li>Tax residency information</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Financial Information:</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        <li>Investment capacity and preferences</li>
                        <li>Source of funds and wealth documentation</li>
                        <li>Banking and transaction details</li>
                        <li>Financial objectives and planning</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Legal Basis and Purposes */}
            <div className="bg-card rounded-2xl p-8 mb-8 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Legal Basis and Purposes for Processing</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Orientheight processes your personal information with strict adherence to applicable data protection
                    regulations. We only collect and use information where we have a proper legal foundation.
                  </p>
                </div>
              </div>
            </div>

            {/* Information Sharing */}
            <div className="bg-card rounded-2xl p-8 mb-8 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Information Sharing and Transfers</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Orientheight operates with the utmost discretion. Your information is shared only when essential to
                    delivering our services or when legally required.
                  </p>

                  <h3 className="text-xl font-semibold mb-3 mt-6">Service Delivery Partners</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>Legal experts specializing in investment migration</li>
                    <li>Government authorities processing citizenship or residency applications</li>
                    <li>Trusted financial institutions facilitating investments</li>
                    <li>Property specialists for real estate investment options</li>
                  </ul>

                  <h3 className="text-xl font-semibold mb-3 mt-6">International Data Transfers</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    As a global firm specializing in international mobility, Orientheight may transfer your information
                    across borders. We implement comprehensive safeguards including advanced encryption, standard
                    contractual clauses, and rigorous vendor assessment.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Security */}
            <div className="bg-card rounded-2xl p-8 mb-8 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Data Security</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Orientheight employs sophisticated security measures to protect your information throughout its
                    lifecycle:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>
                      <strong>Advanced Encryption:</strong> Utilizing industry-leading protocols for data in transit and
                      at rest
                    </li>
                    <li>
                      <strong>Access Controls:</strong> Stringent authentication and authorization systems limiting data
                      access
                    </li>
                    <li>
                      <strong>Secure Infrastructure:</strong> Continuous monitoring and regular security assessments
                    </li>
                    <li>
                      <strong>Staff Training:</strong> Comprehensive data protection education for all personnel
                    </li>
                    <li>
                      <strong>Incident Response:</strong> Robust procedures for addressing potential security events
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Your Rights */}
            <div className="bg-card rounded-2xl p-8 mb-8 border border-border">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Your Data Protection Rights</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    As a valued client of Orientheight, you maintain control over your personal information through
                    extensive rights provided under applicable data protection laws:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li>
                      <strong>Right to Access:</strong> Obtain confirmation of what personal information we hold and
                      receive a copy
                    </li>
                    <li>
                      <strong>Right to Rectification:</strong> Request correction of inaccurate information
                    </li>
                    <li>
                      <strong>Right to Erasure:</strong> Request deletion of your information under specific
                      circumstances
                    </li>
                    <li>
                      <strong>Right to Restriction:</strong> Temporarily limit how we use your information
                    </li>
                    <li>
                      <strong>Right to Data Portability:</strong> Receive your information in a structured format
                    </li>
                    <li>
                      <strong>Right to Object:</strong> Contest our processing based on legitimate interests
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-primary/10 rounded-2xl p-8 border border-primary/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    For any questions about this Privacy Policy or to exercise your data protection rights, please
                    contact our dedicated Privacy Office:
                  </p>
                  <div className="space-y-2">
                    <p className="font-semibold">
                      Email:{" "}
                      <a href="mailto:privacy@orientheight.com" className="text-primary hover:underline">
                        privacy@orientheight.com
                      </a>
                    </p>
                    <p className="font-semibold">
                      Phone:{" "}
                      <a href="tel:+15551234567" className="text-primary hover:underline">
                        +1 (555) 123-4567
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
      <WhatsAppWidget />
    </main>
  )
}
