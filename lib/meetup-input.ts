export type MeetupInput = {
  title: string;
  description: string;
  location: string;
  startsAt: Date;
  maxAttendees: number;
};

type Result = { ok: false; error: string } | { ok: true; data: MeetupInput };

export function parseMeetupInput(body: unknown): Result {
  const { title, description, location, startsAt, maxAttendees } = (body ?? {}) as {
    title?: unknown;
    description?: unknown;
    location?: unknown;
    startsAt?: unknown;
    maxAttendees?: unknown;
  };

  if (typeof title !== "string" || title.trim().length === 0) {
    return { ok: false, error: "Title can't be blank." };
  }
  if (typeof location !== "string" || location.trim().length === 0) {
    return { ok: false, error: "Location can't be blank." };
  }

  const parsedStart = typeof startsAt === "string" ? new Date(startsAt) : null;
  if (!parsedStart || Number.isNaN(parsedStart.getTime())) {
    return { ok: false, error: "Start time is invalid." };
  }
  if (parsedStart.getTime() <= Date.now()) {
    return { ok: false, error: "Start time must be in the future." };
  }

  if (
    typeof maxAttendees !== "number" ||
    !Number.isInteger(maxAttendees) ||
    maxAttendees < 1
  ) {
    return { ok: false, error: "Max people must be at least 1." };
  }

  return {
    ok: true,
    data: {
      title: title.trim(),
      description: typeof description === "string" ? description.trim() : "",
      location: location.trim(),
      startsAt: parsedStart,
      maxAttendees,
    },
  };
}
