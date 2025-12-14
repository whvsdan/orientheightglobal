import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import type { SearchParams } from "@/types/search-params"
import { DashboardStats } from "@/components/admin/dashboard-stats"
import { DashboardTabs } from "@/components/admin/dashboard-tabs"

interface AdminDashboardPageProps {
  searchParams: Promise<SearchParams>
}

export default async function AdminDashboardPage({ searchParams }: AdminDashboardPageProps) {
  const params = await searchParams
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/admin/login")
  }

  const contactSort = params.contactSort || "created_at"
  const contactOrder = params.contactOrder || "desc"
  const newsletterSort = params.newsletterSort || "created_at"
  const newsletterOrder = params.newsletterOrder || "desc"

  // Get submission counts
  const { count: contactCount } = await supabase.from("contact_submissions").select("*", { count: "exact", head: true })

  const { count: newsletterCount } = await supabase
    .from("newsletter_subscriptions")
    .select("*", { count: "exact", head: true })

  // Get all submissions (paginated)
  const { data: allContacts } = await supabase
    .from("contact_submissions")
    .select("*")
    .order(contactSort, { ascending: contactOrder === "asc" })
    .limit(100)

  const { data: allSubscribers } = await supabase
    .from("newsletter_subscriptions")
    .select("*")
    .order(newsletterSort, { ascending: newsletterOrder === "asc" })
    .limit(100)

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader user={user} />

      <div className="container mx-auto px-4 py-8">
        {/* Stats Section */}
        <DashboardStats contactCount={contactCount || 0} newsletterCount={newsletterCount || 0} />

        {/* Tabs Section */}
        <DashboardTabs contacts={allContacts || []} subscribers={allSubscribers || []} />
      </div>
    </div>
  )
}
