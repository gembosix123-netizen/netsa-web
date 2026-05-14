import { NextResponse } from "next/server";

const COOKIE = "netsa_editor";

export async function GET() {
  const { cookies } = await import("next/headers");
  const store = await cookies();
  const v = store.get(COOKIE)?.value;
  if (v !== "1") {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}

export async function POST(request: Request) {
  const secret = process.env.SITE_EDITOR_PASSWORD;
  if (!secret) {
    return NextResponse.json(
      { error: "SITE_EDITOR_PASSWORD not set" },
      { status: 503 },
    );
  }
  const body = (await request.json().catch(() => null)) as {
    password?: string;
  } | null;
  if (!body?.password || body.password !== secret) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "1", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { path: "/", maxAge: 0 });
  return res;
}
