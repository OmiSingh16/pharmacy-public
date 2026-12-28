import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

function getSupabase() {
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const getPublishedPharmacy = unstable_cache(
  async () => {
    const supabase = getSupabase();
    const { data } = await supabase
      .from("published_pharmacy")
      .select("*")
      .eq("id", "00000000-0000-0000-0000-000000000001")
      .maybeSingle();
    return data;
  },
  ["published-pharmacy"],
  { tags: ["pharmacy"], revalidate: 300 }
);

export const getPublishedLicences = unstable_cache(
  async () => {
    const supabase = getSupabase();
    const { data } = await supabase
      .from("published_licences")
      .select("*")
      .order("published_at", { ascending: false });
    return data ?? [];
  },
  ["published-licences"],
  { tags: ["licences"], revalidate: 300 }
);

export const getPublishedPharmacists = unstable_cache(
  async () => {
    const supabase = getSupabase();
    const { data } = await supabase
      .from("published_pharmacists")
      .select("*")
      .order("published_at", { ascending: false });
    return data ?? [];
  },
  ["published-pharmacists"],
  { tags: ["pharmacists"], revalidate: 300 }
);

export const getPublishedMedicines = unstable_cache(
  async () => {
    const supabase = getSupabase();
    const { data } = await supabase
      .from("published_medicines")
      .select("*")
      .order("brand_name", { ascending: true });
    return data ?? [];
  },
  ["published-medicines"],
  { tags: ["medicines"], revalidate: 300 }
);