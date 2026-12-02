import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  generateEditToken,
  hashEditToken,
  isValidSlug,
  sanitizeSlug,
} from "@/lib/inviteSecurity";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const slug = sanitizeSlug(body.slug || "");

    if (!isValidSlug(slug)) {
      return NextResponse.json(
        { error: "Invalid or reserved URL slug (min 3 characters)." },
        { status: 400 }
      );
    }

    const existing = await prisma.invite.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "This URL slug is already taken. Try another one." },
        { status: 409 }
      );
    }

    const editToken = generateEditToken();
    const editKeyHash = hashEditToken(editToken);

    const invite = await prisma.invite.create({
      data: {
        slug,
        templateId: body.templateId || "royal-scroll",
        content: body.content || {},
        editKeyHash,
      },
      select: {
        id: true,
        slug: true,
        templateId: true,
        content: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ invite, editToken }, { status: 201 });
  } catch (err) {
    console.error("POST /api/invites error:", err);
    return NextResponse.json(
      { error: "Failed to publish invite." },
      { status: 500 }
    );
  }
}