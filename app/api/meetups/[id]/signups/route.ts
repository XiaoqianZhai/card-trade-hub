import { prisma } from "@/lib/prisma";
import { getActingMember } from "@/lib/api";

type RouteContext = { params: Promise<{ id: string }> };

async function findMeetup(id: string) {
  const meetupId = Number(id);
  if (!Number.isInteger(meetupId) || meetupId <= 0) return null;
  return prisma.meetup.findUnique({ where: { id: meetupId } });
}

export async function POST(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const meetup = await findMeetup(id);
  if (!meetup) {
    return Response.json({ error: "Meetup not found." }, { status: 404 });
  }

  const member = await getActingMember(request);
  if (!member) {
    return Response.json(
      { error: "No member picked. Pick who you are acting as first." },
      { status: 400 },
    );
  }

  const existing = await prisma.signup.findUnique({
    where: { meetupId_memberId: { meetupId: meetup.id, memberId: member.id } },
  });
  if (existing) {
    return Response.json({ error: "You already signed up." }, { status: 409 });
  }

  const count = await prisma.signup.count({ where: { meetupId: meetup.id } });
  if (count >= meetup.maxAttendees) {
    return Response.json({ error: "This meetup is full." }, { status: 409 });
  }

  const signup = await prisma.signup.create({
    data: { meetupId: meetup.id, memberId: member.id },
    include: { member: true },
  });
  return Response.json(signup, { status: 201 });
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const meetup = await findMeetup(id);
  if (!meetup) {
    return Response.json({ error: "Meetup not found." }, { status: 404 });
  }

  const member = await getActingMember(request);
  if (!member) {
    return Response.json(
      { error: "No member picked. Pick who you are acting as first." },
      { status: 400 },
    );
  }

  const existing = await prisma.signup.findUnique({
    where: { meetupId_memberId: { meetupId: meetup.id, memberId: member.id } },
  });
  if (!existing) {
    return Response.json({ error: "You haven't signed up." }, { status: 404 });
  }

  await prisma.signup.delete({ where: { id: existing.id } });
  return Response.json({ ok: true });
}
