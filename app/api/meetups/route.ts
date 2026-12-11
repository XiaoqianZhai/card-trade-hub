import { prisma } from "@/lib/prisma";
import { getActingMember } from "@/lib/api";
import { parseMeetupInput } from "@/lib/meetup-input";

export async function GET() {
  const meetups = await prisma.meetup.findMany({
    where: { startsAt: { gt: new Date() } },
    orderBy: { startsAt: "asc" },
    include: { creator: true, signups: { include: { member: true } } },
  });
  return Response.json(meetups);
}

export async function POST(request: Request) {
  const member = await getActingMember(request);
  if (!member) {
    return Response.json(
      { error: "No member picked. Pick who you are acting as first." },
      { status: 400 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = parseMeetupInput(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const meetup = await prisma.meetup.create({
    data: { ...parsed.data, creatorId: member.id },
    include: { creator: true, signups: { include: { member: true } } },
  });
  return Response.json(meetup, { status: 201 });
}
