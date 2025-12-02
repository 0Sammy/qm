import { type NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const page = Number(searchParams.get("page") || "1");

        if (page < 1) {
            return NextResponse.json({ error: "Invalid page number" }, { status: 400 });
        }

        let lastId: string | undefined = undefined;
        let currentPageData: any = null;

        for (let i = 1; i <= page; i++) {
            const { data, error } = await resend.emails.list({
                after: lastId,
            });

            if (error) {
                return NextResponse.json({ error: error.message }, { status: 400 });
            }

            // If we reached a page that doesn't exist
            if (!data || data.data.length === 0) {
                return NextResponse.json({ data: [] });
            }

            currentPageData = data;

            // If next page exists, get last ID to paginate
            if (data.has_more) {
                lastId = data.data[data.data.length - 1].id;
            } else {
                // If user requested a page that does not exist
                if (i !== page) {
                    return NextResponse.json({ data: [] });
                }
            }
        }

        // The final page's data
        return NextResponse.json({ data: currentPageData });

    } catch (error) {
        console.error("List emails error:", error);
        return NextResponse.json({ error: "Failed to fetch emails" }, { status: 500 });
    }
}
