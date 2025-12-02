"use client"

import { useState, useEffect } from "react";

// Utils
import { formatDate } from "@/utils/format";

// Components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Icons
import { Mail, CheckCircle2, Eye, AlertCircle, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";

type Email = {
    id: string
    to: string[]
    from: string
    created_at: string
    subject: string
    last_event: string
    cc: string[] | null
    bcc: string[] | null
}

const statusConfig = {
    delivered: {
        icon: CheckCircle2,
        color: "text-green-600 dark:text-green-400",
        bg: "bg-green-50 dark:bg-green-950/30",
        label: "Delivered",
    },
    opened: {
        icon: Eye,
        color: "text-blue-600 dark:text-blue-400",
        bg: "bg-blue-50 dark:bg-blue-950/30",
        label: "Opened",
    },
    default: {
        icon: AlertCircle,
        color: "text-yellow-600 dark:text-yellow-400",
        bg: "bg-yellow-50 dark:bg-yellow-950/30",
        label: "Pending",
    },
}

export default function EmailHistory() {

    const [emails, setEmails] = useState<Email[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [cursors, setCursors] = useState<string[]>([""])
    const [currentPageIndex, setCurrentPageIndex] = useState(0)
    const [hasMore, setHasMore] = useState(false)

    useEffect(() => {
        fetchEmails()
    }, [])

    const fetchEmails = async (cursor?: string) => {
        setIsLoading(true)
        try {
            const url = new URL("/api/list-emails", window.location.origin)
            if (cursor) {
                url.searchParams.append("cursor", cursor)
            }

            const response = await fetch(url.toString())
            const data = await response.json()

            if (response.ok) {
                setEmails(data.data.data || [])
                setHasMore(data.data.has_more || false)
            } else {
                alert(data.error || "Failed to fetch emails")
            }
        } catch (err) {
            alert("An error occurred while fetching emails")
        } finally {
            setIsLoading(false)
        }
    }

    const handleNextPage = async (nextCursor: string) => {
        const newIndex = currentPageIndex + 1
        const updatedCursors = [...cursors]
        updatedCursors[newIndex] = nextCursor
        setCursors(updatedCursors)
        setCurrentPageIndex(newIndex)
        await fetchEmails(nextCursor)
    }

    const handlePreviousPage = () => {
        const newIndex = currentPageIndex - 1
        setCurrentPageIndex(newIndex)
        fetchEmails(cursors[newIndex] || "")
    }

    const getStatusConfig = (status: string) => {
        return statusConfig[status as keyof typeof statusConfig] || statusConfig.default
    }

    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-center">
                <div>
                    <CardTitle>Email History</CardTitle>
                    <CardDescription className="mt-0.5">View all sent emails and their delivery status</CardDescription>
                </div>
                <Button onClick={() => fetchEmails(cursors[currentPageIndex])} disabled={isLoading} variant="outline" size="sm" className="gap-2 bg-transparent">
                    <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
                    {isLoading ? "Refreshing..." : "Refresh"}
                </Button>
            </CardHeader>
            <CardContent className="p-2 md:p-4 xl:p-6">
                {isLoading ? (
                    <div className="flex justify-center items-center py-12">
                        <div className="text-center">
                            <div className="mx-auto mb-2 border-2 border-primary border-t-transparent rounded-full size-8 animate-spin"></div>
                            <p className="text-muted-foreground text-sm">Loading emails...</p>
                        </div>
                    </div>
                ) : emails.length === 0 ? (
                    <div className="flex flex-col justify-center items-center py-12">
                        <Mail className="mb-3 size-12 text-muted-foreground/50" />
                        <p className="text-muted-foreground">No emails sent yet</p>
                    </div>
                ) : (
                    <>
                        <div className="gap-3 grid">
                            {emails.map((email) => {

                                const config = getStatusConfig(email.last_event);
                                const StatusIcon = config.icon;

                                return (
                                    <div key={email.id} className="group hover:bg-accent/20 p-4 border border-border hover:border-primary/50 rounded-lg overflow-x-hidden transition-all duration-200 cursor-pointer">
                                        <div className="flex md:flex-row flex-col md:justify-between items-start gap-4">
                                            {/* Left section: Subject and recipients */}
                                            <div className="flex-1 min-w-0">
                                                <h3 className="mb-1 font-medium text-foreground group-hover:text-primary truncate transition-colors">
                                                    {email.subject || "(No subject)"}
                                                </h3>
                                                <div className="space-y-1">
                                                    <p className="text-muted-foreground truncate">
                                                        <span className="font-medium">To:</span> {email.to.join(", ")}
                                                    </p>
                                                    {email.cc && email.cc.length > 0 && (
                                                        <p className="text-muted-foreground truncate">
                                                            <span className="font-medium">CC:</span> {email.cc.join(", ")}
                                                        </p>
                                                    )}
                                                    {email.bcc && email.bcc.length > 0 && (
                                                        <p className="text-muted-foreground truncate">
                                                            <span className="font-medium">BCC:</span> {email.bcc.join(", ")}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Right section: Status, Date, and Action */}
                                            <div className="flex flex-shrink-0 items-center gap-4">
                                                {/* Status indicator */}
                                                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${config.bg}`}>
                                                    <StatusIcon className={`size-4 ${config.color}`} />
                                                    <span className={`text-xs font-medium ${config.color} capitalize`}>{config.label}</span>
                                                </div>

                                                {/* Date */}
                                                <div className="min-w-fit text-muted-foreground text-xs text-right">
                                                    {formatDate(new Date(email.created_at))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {emails.length === 20 && (
                            <div className="flex justify-between items-center mt-6 pt-4 border-border border-t">
                                <Button onClick={handlePreviousPage} disabled={currentPageIndex === 0 || isLoading} variant="outline" size="sm" className="gap-2 bg-transparent">
                                    <ChevronLeft className="size-4" />
                                    Previous
                                </Button>
                                <span className="text-muted-foreground text-sm">Page {currentPageIndex + 1}</span>
                                <Button onClick={() => {
                                    const lastEmail = emails[emails.length - 1]
                                    handleNextPage(lastEmail.id)
                                }} disabled={!hasMore || isLoading} variant="outline" size="sm" className="gap-2">
                                    Next
                                    <ChevronRight className="size-4" />
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </CardContent>
        </Card>
    )
}
