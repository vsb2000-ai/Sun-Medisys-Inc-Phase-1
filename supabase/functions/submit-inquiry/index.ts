// Submit Inquiry Edge Function — handles validation, rate limiting, spam detection
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SPAM_KEYWORDS = [
  "buy now",
  "click here",
  "free money",
  "lottery",
  "winner",
  "congratulations",
  "viagra",
  "casino",
  "crypto",
  "bitcoin",
  "investment opportunity",
  "make money fast",
  "nigerian prince",
  "wire transfer",
  "act now",
  "limited time",
  "no obligation",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function detectSpam(name: string, details: string): boolean {
  const combined = `${name} ${details}`.toLowerCase();
  return SPAM_KEYWORDS.some((kw) => combined.includes(kw));
}

function calculateLeadScore(data: Record<string, unknown>): number {
  let score = 0;
  if (data.full_name) score += 10;
  if (data.email) score += 15;
  if (data.phone) score += 15;
  if (data.country) score += 10;
  if (data.product_of_interest) score += 20;
  if (data.additional_details && (data.additional_details as string).length > 20) score += 15;
  if (data.additional_details && (data.additional_details as string).length > 100) score += 15;
  return score;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const body = await req.json();
    const { full_name, email, country, phone, product_of_interest, additional_details, source_page } = body;

    // Validation
    if (!full_name || !country || !phone) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (email && !EMAIL_REGEX.test(email)) {
      return new Response(JSON.stringify({ error: "Invalid email format" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Capture IP
    const ip_address =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-real-ip") ||
      "unknown";

    // Rate limiting: max 3 per IP per hour
    const oneHourAgo = new Date(Date.now() - 3600000).toISOString();
    const { count } = await supabase
      .from("inquiries")
      .select("id", { count: "exact", head: true })
      .eq("ip_address", ip_address)
      .gte("created_at", oneHourAgo);

    if ((count ?? 0) >= 3) {
      return new Response(JSON.stringify({ error: "Too many submissions. Please try again later." }), {
        status: 429,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Spam detection
    const isSpam = detectSpam(full_name, additional_details || "");
    const leadScore = calculateLeadScore({ full_name, email, country, phone, product_of_interest, additional_details });

    const record = {
      full_name: full_name.trim().slice(0, 100),
      email: email ? email.trim().slice(0, 255) : null,
      country: country.trim().slice(0, 100),
      phone: phone.trim().slice(0, 20),
      product_of_interest: product_of_interest ? product_of_interest.trim().slice(0, 200) : null,
      additional_details: additional_details ? additional_details.trim().slice(0, 1000) : null,
      source_page: source_page ? source_page.trim().slice(0, 500) : null,
      ip_address,
      status: isSpam ? "Spam" : "New",
      is_spam: isSpam,
      lead_score: leadScore,
    };

    const { error } = await supabase.from("inquiries").insert(record);

    if (error) {
      console.error("Insert error:", error);
      return new Response(JSON.stringify({ error: "Failed to submit inquiry" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
