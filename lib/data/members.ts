import { prisma } from "@/lib/prisma";

export function getMembers() {
  return prisma.member.findMany({ orderBy: { name: "asc" } });
}

export type MemberWithCounts = Awaited<ReturnType<typeof getMembersWithCounts>>[number];

export function getMembersWithCounts() {
  return prisma.member.findMany({
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      createdAt: true,
      _count: { select: { listings: true, ratings: true, meetups: true, signups: true } },
    },
  });
}

export type MemberProfile = NonNullable<Awaited<ReturnType<typeof getMemberProfile>>>;

export async function getMemberProfile(id: number) {
  return prisma.member.findUnique({
    where: { id },
    include: {
      listings: {
        orderBy: { createdAt: "desc" },
        include: { card: true, member: true },
      },
      ratings: {
        orderBy: { createdAt: "desc" },
        include: { card: true },
      },
      meetups: {
        orderBy: { startsAt: "desc" },
        include: { signups: { include: { member: true } } },
      },
      signups: {
        orderBy: { id: "asc" },
        include: { meetup: { include: { creator: true, signups: true } } },
      },
    },
  });
}
