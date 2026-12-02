import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashEditToken } from "@/lib/inviteSecurity";

type RouteContext = {
  params: Promise<{ slug: string; wishId: string }>;
};

async function verifyOwner(slug: string, req: Request) {
  const editToken = req.headers.get("x-edit-token") || "";
  if (!editToken) return { error: "Missing edit token.", status: 401 };

  const invite = await prisma.invite.findUnique({
    where: { slug },
    select: { id: true, editKeyHash: true },
  });
  if (!invite) return { error: "Invite not found.", status: 404 };

  if (invite.editKeyHash !== hashEditToken(editToken)) {
    return { error: "Invalid edit token.", status: 403 };
  }

  return { inviteId: invite.id };
}

export async function PATCH(req: Request, context: RouteContext) {
  const { slug, wishId } = await context.params;
  const auth = await verifyOwner(slug, req);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const body = await req.json();
  const updated = await prisma.wish.updateMany({
    where: { id: wishId, inviteId: auth.inviteId },
    data: { isVisible: Boolean(body.isVisible) },
  });

  if (updated.count === 0) {
    return NextResponse.json({ error: "Wish not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, isVisible: Boolean(body.isVisible) });
}

export async function DELETE(req: Request, context: RouteContext) {
  const { slug, wishId } = await context.params;
  const auth = await verifyOwner(slug, req);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const deleted = await prisma.wish.deleteMany({
    where: { id: wishId, inviteId: auth.inviteId },
  });

  if (deleted.count === 0) {
    return NextResponse.json({ error: "Wish not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}