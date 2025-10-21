import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();

  const res = await fetch("https://webhook.site/a123468c-665f-45fa-b2dd-41e154016008", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return NextResponse.json({ status: "ok" });
}
