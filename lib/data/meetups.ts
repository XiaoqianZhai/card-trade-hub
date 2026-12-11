import { prisma } from "@/lib/prisma";

export async function getUpcomingMeetups() {
  return prisma.meetup.findMany({
    where: { startsAt: { gt: new Date() } },
    orderBy: { startsAt: "asc" },
    include: { creator: true, signups: { include: { member: true } } },
  });
}

export async function getMeetupDetail(id: number) {
  return prisma.meetup.findUnique({
    where: { id },
    include: { creator: true, signups: { include: { member: true } } },
  });
}
