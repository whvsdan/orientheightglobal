"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, ExternalLink } from "lucide-react"

interface BrochureDownloadFormProps {
  country: string
  type: "citizenship" | "residency"
  brochureUrl?: string
}

export function BrochureDownloadForm({ country, type, brochureUrl }: BrochureDownloadFormProps) {
  const handleDownload = () => {
    // Use the unified brochure URLs
    const brochureLinks = {
      citizenship: "https://drive.google.com/file/d/1yHONR7vUB7SFVZP_Duc4cOlCEJbUtRWa/view?usp=sharing",
      residency: "https://drive.google.com/file/d/1a6r9D5sTiwZ7hVyiBKD4kfVFwdxvR0_h/view?usp=sharing",
    }

    const url = brochureUrl || brochureLinks[type]
    window.open(url, "_blank")
  }

  return (
    <Card className="border-0 shadow-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Download className="w-5 h-5 text-primary" />
          Download Program Brochure
        </CardTitle>
        <CardDescription className="text-slate-300">
          Get detailed information about the {country} {type} program
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
          <h4 className="font-semibold text-white mb-2">What's Included:</h4>
          <ul className="space-y-2 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Detailed program requirements and investment options
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Benefits and advantages of the program
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Step-by-step application process
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Processing timelines and fees
            </li>
          </ul>
        </div>

        <Button
          onClick={handleDownload}
          className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg shadow-lg hover:shadow-xl transition-all"
        >
          <Download className="w-5 h-5 mr-2" />
          Download {type === "citizenship" ? "Citizenship" : "Residency"} Brochure
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>

        <p className="text-xs text-slate-400 text-center">Opens in Google Drive • No registration required</p>
      </CardContent>
    </Card>
  )
}
