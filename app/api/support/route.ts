import { answerFor } from "@/lib/support-faq";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const message = typeof (body as { message?: unknown })?.message === "string"
    ? (body as { message: string }).message.trim()
    : "";

  if (!message) {
    return Response.json({ error: "message must not be empty" }, { status: 400 });
  }
  if (message.length > 500) {
    return Response.json({ error: "message must be 500 characters or fewer" }, { status: 400 });
  }

  return Response.json({ reply: answerFor(message) });
}
