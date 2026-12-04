import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const authorization = request.headers.get("authorization");

  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ revalidated: false, message: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("jornadas");
  revalidatePath("/", "page");
  revalidatePath("/jornadas-gastronomicas", "page");
  revalidatePath("/calendario", "page");
  revalidatePath("/calendario/[periodo]", "page");
  revalidatePath("/jornadas/[slug]", "page");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ revalidated: true, now: new Date().toISOString() });
}
