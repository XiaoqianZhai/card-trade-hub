import { prisma } from "@/lib/prisma";

export function getMembers() {
  return prisma.member.findMany({ orderBy: { name: "asc" } });
}
