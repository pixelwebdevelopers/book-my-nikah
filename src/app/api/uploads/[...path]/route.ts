import { NextResponse } from "next/server";
import { readFile, stat } from "fs/promises";
import path from "path";
import { getAdminSession } from "@/lib/auth";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await context.params;
  if (!segments || segments.length < 2) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const folder = segments[0];
  if (folder !== "avatars" && folder !== "documents") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Protect sensitive verification documents (CNIC, licenses, certificates) behind admin auth
  if (folder === "documents") {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const baseDir = path.resolve(process.cwd(), "storage", "uploads", folder);
  const filePath = path.resolve(baseDir, ...segments.slice(1));

  // Prevent path traversal
  if (!filePath.startsWith(baseDir + path.sep)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const info = await stat(filePath);
    if (!info.isFile()) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const data = await readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_BY_EXT[ext] || "application/octet-stream";

    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(info.size),
        "Cache-Control":
          folder === "avatars"
            ? "public, max-age=86400"
            : "private, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
