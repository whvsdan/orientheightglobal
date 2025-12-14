"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, Users } from "lucide-react"
import { ContactSubmissionsManager } from "@/components/admin/contact-submissions-manager"
import { NewsletterSubscriptionsManager } from "@/components/admin/newsletter-subscriptions-manager"

interface ContactSubmission {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  service_interest: string
  message: string
  created_at: string
}

interface NewsletterSubscription {
  id: string
  email: string
  created_at: string
}

interface DashboardTabsProps {
  contacts: ContactSubmission[]
  subscribers: NewsletterSubscription[]
}

export function DashboardTabs({ contacts, subscribers }: DashboardTabsProps) {
  const [activeTab, setActiveTab] = useState("contacts")

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-2 bg-card/50 border border-primary/20">
        <TabsTrigger value="contacts" className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          Contact Submissions
        </TabsTrigger>
        <TabsTrigger value="subscribers" className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          Newsletter Subscribers
        </TabsTrigger>
      </TabsList>

      <TabsContent value="contacts" className="mt-6">
        <ContactSubmissionsManager initialData={contacts} />
      </TabsContent>

      <TabsContent value="subscribers" className="mt-6">
        <NewsletterSubscriptionsManager initialData={subscribers} />
      </TabsContent>
    </Tabs>
  )
}
