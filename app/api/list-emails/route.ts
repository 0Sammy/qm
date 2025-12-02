import { type NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY)

export async function GET(request: NextRequest) {

    try {
        const { data, error } = await resend.emails.list({ limit: 100 })

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 400 })
        }

        return NextResponse.json({ data })
    } catch (error) {
        console.error("List emails error:", error)
        return NextResponse.json({ error: "Failed to fetch emails" }, { status: 500 })
    }
}
