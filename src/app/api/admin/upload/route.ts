import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

const ALLOWED_DOC_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const kind = formData.get("kind") === "avatar" ? "avatar" : "document";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File size exceeds 10MB limit." },
        { status: 400 }
      );
    }

    const allowed = kind === "avatar" ? ALLOWED_IMAGE_TYPES : ALLOWED_DOC_TYPES;
    if (!allowed.has(file.type)) {
      return NextResponse.json(
        {
          error:
            kind === "avatar"
              ? "Avatar must be JPG, PNG, or WebP."
              : "Document must be PDF, JPG, PNG, or WebP.",
        },
        { status: 400 }
      );
    }

    const folder = kind === "avatar" ? "avatars" : "documents";
    const uploadDir = path.join(process.cwd(), "storage", "uploads", folder);
    await mkdir(uploadDir, { recursive: true });

    const ext =
      path.extname(file.name) ||
      (file.type === "application/pdf" ? ".pdf" : ".png");
    const safeBase = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .slice(0, 40);
    const uniqueName = `${safeBase || "file"}-${crypto.randomBytes(6).toString("hex")}${ext}`;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await writeFile(path.join(uploadDir, uniqueName), buffer);

    return NextResponse.json({
      fileUrl: `/api/uploads/${folder}/${uniqueName}`,
      fileName: file.name,
      fileSize: file.size,
      mimeType: file.type,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload file." },
      { status: 500 }
    );
  }
}
