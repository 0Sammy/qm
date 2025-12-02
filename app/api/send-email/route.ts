import { type NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Templates
import Sales from "@/components/Emails/Sales";
import Sales1 from "@/components/Emails/Sales1";
import Legal from "@/components/Emails/Legal";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {

    try {
        const { from, to, cc, bcc, subject, content, template } = await request.json();

        if (!to || !Array.isArray(to) || to.length === 0) {
            return NextResponse.json({ error: "Invalid recipients" }, { status: 400 })
        }

        if (!subject || !content) {
            return NextResponse.json({ error: "Subject and content are required" }, { status: 400 })
        }

        const renderers = {
            sales: Sales,
            sales1: Sales1,
            legal: Legal,
        }
        const html = template && renderers[template as "sales" | "sales1" | "legal"]
            ? renderers[template as "sales" | "sales1" | "legal"]({ content }).html
            : content

        const emailData: any = {
            from: `TOO QMF <${from}>`,
            to,
            subject,
            replyTo: 'info@qmfuels.kz',
            html,
        }

        if (cc && cc.length > 0) {
            emailData.cc = cc
        }

        if (bcc && bcc.length > 0) {
            emailData.bcc = bcc
        }

        const data = await resend.emails.send(emailData)

        if (data.error) {
            return NextResponse.json({ error: data.error.message }, { status: 400 })
        }

        return NextResponse.json({ data })
    } catch (error) {
        console.error("Send email error:", error)
        return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
    }
}
