import { getMemberProfile } from "@/lib/data/members";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) {
    return Response.json({ error: "Member not found" }, { status: 404 });
  }

  const member = await getMemberProfile(id);
  if (!member) {
    return Response.json({ error: "Member not found" }, { status: 404 });
  }

  return Response.json(member);
}
