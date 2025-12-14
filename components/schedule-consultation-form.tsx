"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Mail, User, Phone } from "lucide-react"
import { toast } from "sonner"

interface ScheduleConsultationFormProps {
  country: string
  type: "citizenship" | "residency"
}

export function ScheduleConsultationForm({ country, type }: ScheduleConsultationFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    preferredDate: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate sending consultation request
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In production, this would call an API endpoint to schedule consultation
      console.log("Scheduling consultation:", {
        country,
        type,
        ...formData,
      })

      toast.success("Consultation scheduled!", {
        description: "Our team will contact you shortly to confirm your appointment.",
      })

      setFormData({ name: "", email: "", phone: "", preferredDate: "" })
    } catch (error) {
      toast.error("Failed to schedule consultation", {
        description: "Please try again or contact support.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border-0 bg-gradient-to-br from-secondary/5 to-secondary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-secondary" />
          Schedule Consultation
        </CardTitle>
        <CardDescription>Book a free consultation with our experts</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                type="tel"
                name="phone"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={handleChange}
                required
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Preferred Date</label>
            <Input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} required />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full bg-secondary hover:bg-secondary/90">
            {isLoading ? "Scheduling..." : "Schedule Consultation"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
