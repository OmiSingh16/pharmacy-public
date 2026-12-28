import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-revalidate-secret");
  if (!secret || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  revalidateTag("pharmacy", { expire: 0 });
  revalidateTag("licences", { expire: 0 });
  revalidateTag("pharmacists", { expire: 0 });
  revalidateTag("medicines", { expire: 0 });
  revalidatePath("/", "layout");

  return NextResponse.json({ ok: true, at: new Date().toISOString() });
}