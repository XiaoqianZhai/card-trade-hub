import { prisma } from "@/lib/prisma";

export async function getActingMember(request: Request) {
  const raw = request.headers.get("x-member-id");
  if (raw === null) return null;
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) return null;
  return prisma.member.findUnique({ where: { id } });
}
