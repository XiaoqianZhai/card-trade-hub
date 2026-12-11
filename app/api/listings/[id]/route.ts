import { prisma } from "@/lib/prisma";
import { getActingMember } from "@/lib/api";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const listingId = Number(id);
  const listing =
    Number.isInteger(listingId) && listingId > 0
      ? await prisma.listing.findUnique({ where: { id: listingId } })
      : null;
  if (!listing) {
    return Response.json({ error: "Listing not found." }, { status: 404 });
  }

  const member = await getActingMember(request);
  if (!member) {
    return Response.json(
      { error: "No member picked. Pick who you are acting as first." },
      { status: 400 },
    );
  }

  if (listing.memberId !== member.id) {
    return Response.json(
      { error: "Only the member who posted this listing can update it." },
      { status: 403 },
    );
  }

  if (listing.status === "DONE") {
    return Response.json(
      { error: "This listing is already done." },
      { status: 409 },
    );
  }

  const updated = await prisma.listing.update({
    where: { id: listing.id },
    data: { status: "DONE" },
    include: { card: true, member: true },
  });
  return Response.json(updated);
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const listingId = Number(id);
  const listing =
    Number.isInteger(listingId) && listingId > 0
      ? await prisma.listing.findUnique({ where: { id: listingId } })
      : null;
  if (!listing) {
    return Response.json({ error: "Listing not found." }, { status: 404 });
  }

  const member = await getActingMember(request);
  if (!member) {
    return Response.json(
      { error: "No member picked. Pick who you are acting as first." },
      { status: 400 },
    );
  }

  if (listing.memberId !== member.id) {
    return Response.json(
      { error: "Only the member who posted this listing can delete it." },
      { status: 403 },
    );
  }

  await prisma.listing.delete({ where: { id: listing.id } });
  return Response.json({ ok: true });
}
