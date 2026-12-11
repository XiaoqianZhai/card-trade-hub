import { getMembers } from "@/lib/data/members";

export async function GET() {
  const members = await getMembers();
  return Response.json(members);
}
