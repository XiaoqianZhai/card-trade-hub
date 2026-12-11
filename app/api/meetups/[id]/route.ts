import { prisma } from "@/lib/prisma";
import { getActingMember } from "@/lib/api";
import { getMeetupDetail } from "@/lib/data/meetups";
import { parseMeetupInput } from "@/lib/meetup-input";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const meetupId = Number(id);
  const meetup =
    Number.isInteger(meetupId) && meetupId > 0 ? await getMeetupDetail(meetupId) : null;
  if (!meetup) {
    return Response.json({ error: "Meetup not found." }, { status: 404 });
  }
  return Response.json(meetup);
}

async function findMeetup(id: string) {
  const meetupId = Number(id);
  if (!Number.isInteger(meetupId) || meetupId <= 0) return null;
  return prisma.meetup.findUnique({ where: { id: meetupId } });
}

export async function PATCH(request: Request, { params }: RouteContext) {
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

  if (meetup.creatorId !== member.id) {
    return Response.json(
      { error: "Only the creator can edit this meetup." },
      { status: 403 },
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

  const signupCount = await prisma.signup.count({ where: { meetupId: meetup.id } });
  if (parsed.data.maxAttendees < signupCount) {
    return Response.json(
      {
        error: `Can't set max people below the ${signupCount} already signed up.`,
      },
      { status: 400 },
    );
  }

  const updated = await prisma.meetup.update({
    where: { id: meetup.id },
    data: parsed.data,
    include: { creator: true, signups: { include: { member: true } } },
  });
  return Response.json(updated);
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

  if (meetup.creatorId !== member.id) {
    return Response.json(
      { error: "Only the creator can delete this meetup." },
      { status: 403 },
    );
  }

  await prisma.meetup.delete({ where: { id: meetup.id } });
  return Response.json({ ok: true });
}
