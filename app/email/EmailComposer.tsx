"use client"

import { useState } from "react";
import { toast } from "react-fox-toast";

// Utils
import { parseEmails } from "@/utils/format";

// Components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MarkdownEditor from "./MarkdownEditor";

export default function EmailComposer() {

    const [recipients, setRecipients] = useState<string>("");
    const [from, setFrom] = useState<string>("info@qmfuels.kz");
    const [cc, setCc] = useState<string>("");
    const [bcc, setBcc] = useState<string>("pierrelaurent808@gmail.com");
    const [subject, setSubject] = useState<string>("");
    const [content, setContent] = useState<string>("");
    const [selectedTemplate, setSelectedTemplate] = useState<"sales" | "sales1" | "legal" | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [successMessage, setSuccessMessage] = useState<string>("");

    //Functions
    const reset = () => {
        setRecipients("");
        setCc("");
        setBcc("");
        setSubject("");
        setContent("");
        setSelectedTemplate(null);
        setTimeout(() => setSuccessMessage(""), 5000);
    }

    const handleSend = async () => {
        if (!recipients.trim()) {
            toast.warning("Please enter at least one recipient")
            return
        }

        if (!subject.trim() || !content.trim()) {
            toast.warning("Please enter a subject and content")
            return
        }

        if (!selectedTemplate) {
            const approve = confirm("No Template was selected, do you wish to continue?");
            if (!approve) return;
        }

        setIsLoading(true)
        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    from: from,
                    to: parseEmails(recipients),
                    cc: parseEmails(cc),
                    bcc: parseEmails(bcc),
                    subject,
                    content: content,
                    template: selectedTemplate,
                }),
            })

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.error || "Failed to send email")
                return
            }

            setSuccessMessage(`Email sent successfully!`);
            toast.success("Your Email was sent successfully!!!")
            reset();
        } catch (err) {
            toast.error("An error occurred while sending email")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="gap-6 grid grid-cols-1 lg:grid-cols-3">
            {/* Main Editor */}
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Compose Email</CardTitle>
                        <CardDescription>Write and send your email. Separate multiple emails with commas</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {successMessage && (
                            <div className="bg-green-50 p-3 border border-green-200 rounded-lg text-green-800">
                                {successMessage}
                            </div>
                        )}

                        <div>
                            <label className="block mb-2 font-medium text-foreground">From Email</label>
                            <Input type="text" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="support@qmfuels.kz" disabled={isLoading} />
                        </div>

                        <div>
                            <label className="block mb-2 font-medium text-foreground">Recipients</label>
                            <Input type="text" value={recipients} onChange={(e) => setRecipients(e.target.value)} placeholder="email@example.com, another@example.com" disabled={isLoading} />
                        </div>

                        <div>
                            <label className="block mb-2 font-medium text-foreground">CC</label>
                            <Input type="text" value={cc} onChange={(e) => setCc(e.target.value)} placeholder="cc@example.com" disabled={isLoading} />
                        </div>

                        <div>
                            <label className="block mb-2 font-medium text-foreground">BCC</label>
                            <Input type="text" value={bcc} onChange={(e) => setBcc(e.target.value)} placeholder="bcc@example.com" disabled={isLoading} />
                        </div>

                        <div>
                            <label className="block mb-2 font-medium text-foreground">Subject</label>
                            <Input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Email subject" disabled={isLoading} />
                        </div>

                        <div>
                            <label className="block mb-2 font-medium text-foreground">Content</label>
                            <MarkdownEditor value={content} onChange={setContent} disabled={isLoading} />
                        </div>

                        <Button onClick={handleSend} disabled={isLoading} className="w-full h-10 md:h-12 cursor-pointer">
                            {isLoading ? "Sending..." : "Send Email"}
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Templates Sidebar */}
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Templates</CardTitle>
                        <CardDescription>Quick start templates</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {["sales", "sales1", "legal"].map((template) => (
                            <button key={template} onClick={() => setSelectedTemplate(template as "sales" | "sales1" | "legal")}
                                className={`w-full p-3 rounded-lg border-2 cursor-pointer text-left transition ${selectedTemplate === template ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                                    }`} disabled={isLoading}>
                                <p className="font-medium text-foreground capitalize">{template} Template</p>
                            </button>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
