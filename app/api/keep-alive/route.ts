import { createClient } from "@supabase/supabase-js";
import { Database } from "@/lib/database.types";

// Hit by a Vercel Schedule (see vercel.json) so the Supabase project
// sees activity and isn't paused after a week of inactivity.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;

  if (
    !cronSecret ||
    request.headers.get("authorization") !== `Bearer ${cronSecret}`
  ) {
    return new Response("Unauthorized", { status: 401 });
  }

  const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false } },
  );

  const { error } = await supabase.from("records").select("id").limit(1);

  if (error) {
    console.error("Keep-alive query failed:", error.message);
    return Response.json({ ok: false }, { status: 500 });
  }

  return Response.json({ ok: true });
}
