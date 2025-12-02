"use client"

import { Textarea } from "@/components/ui/textarea";

type MarkdownEditorProps = {
    value: string
    onChange: (value: string) => void
    disabled?: boolean
}

export default function MarkdownEditor({ value, onChange, disabled }: MarkdownEditorProps) {
    return (
        <div className="space-y-2">
            <div className="gap-2 grid grid-cols-1 md:grid-cols-2">
                <Textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder="Write your email content here. Markdown is supported." disabled={disabled} rows={15} className="min-h-60 font-mono" />
                <div className="bg-muted p-4 border border-border rounded-md overflow-auto">
                    <div className="dark:prose-invert max-w-none prose prose-sm">
                        <h3 className="mb-2 font-semibold text-foreground">Preview</h3>
                        <div className="text-foreground whitespace-pre-wrap">{value || "Preview will appear here..."}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
