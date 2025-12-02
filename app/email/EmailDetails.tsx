"use client"

import { useState, useEffect } from "react";
import { toast } from "react-fox-toast";

// Components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type EmailDetailProps = {
  emailId: string
  onBack: () => void
}

type EmailDetails = {
  id: string
  to: string[]
  from: string
  created_at: string
  subject: string
  html: string
  text: string | null
  bcc: string[]
  cc: string[]
  reply_to: string[]
  last_event: string
}

export default function EmailDetail({ emailId, onBack }: EmailDetailProps) {

  const [email, setEmail] = useState<EmailDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchEmailDetail()
  }, [emailId])

  const fetchEmailDetail = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/get-email?id=${emailId}`)
      const data = await response.json()

      if (response.ok) {
        setEmail(data.data)
      } else {
        toast.error(data.error || "Failed to fetch email details")
        onBack()
      }
    } catch (err) {
      toast.error("An error occurred while fetching email details")
      onBack()
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-8">
          <p className="text-muted-foreground text-center">Loading email details...</p>
        </CardContent>
      </Card>
    )
  }

  if (!email) {
    return (
      <Card>
        <CardContent className="py-8">
          <p className="text-muted-foreground text-center">Email not found</p>
          <Button onClick={onBack} className="mt-4 w-full">
            Back to History
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>{email.subject}</CardTitle>
              <CardDescription>Email ID: {email.id}</CardDescription>
            </div>
            <Button onClick={onBack} variant="outline">
              Back
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Email Metadata */}
          <div className="gap-4 grid grid-cols-2 bg-muted p-4 rounded-lg">
            <div>
              <p className="font-medium text-muted-foreground text-xs">From</p>
              <p className="text-foreground text-sm">{email.from}</p>
            </div>
            <div>
              <p className="font-medium text-muted-foreground text-xs">Status</p>
              <p className="text-foreground text-sm capitalize">{email.last_event}</p>
            </div>
            <div>
              <p className="font-medium text-muted-foreground text-xs">To</p>
              <p className="text-foreground text-sm">{email.to.join(", ")}</p>
            </div>
            <div>
              <p className="font-medium text-muted-foreground text-xs">Date</p>
              <p className="text-foreground text-sm">{new Date(email.created_at).toLocaleString()}</p>
            </div>
            {email.cc.length > 0 && (
              <div>
                <p className="font-medium text-muted-foreground text-xs">CC</p>
                <p className="text-foreground text-sm">{email.cc.join(", ")}</p>
              </div>
            )}
            {email.bcc.length > 0 && (
              <div>
                <p className="font-medium text-muted-foreground text-xs">BCC</p>
                <p className="text-foreground text-sm">{email.bcc.join(", ")}</p>
              </div>
            )}
          </div>

          {/* Email Content */}
          <div>
            <h3 className="mb-3 font-medium text-foreground">Email Content</h3>
            <div className="bg-card p-4 border border-border rounded-lg">
              {email.html ? (
                <div
                  className="dark:prose-invert max-w-none text-foreground prose prose-sm"
                  dangerouslySetInnerHTML={{ __html: email.html }}
                />
              ) : email.text ? (
                <pre className="text-foreground text-sm whitespace-pre-wrap">{email.text}</pre>
              ) : (
                <p className="text-muted-foreground text-sm">No content available</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
