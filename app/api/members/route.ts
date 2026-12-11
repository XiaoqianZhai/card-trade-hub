import { prisma } from "@/lib/prisma";

export async function GET() {
  const members = await prisma.member.findMany({ orderBy: { name: "asc" } });
  return Response.json(members);
}
