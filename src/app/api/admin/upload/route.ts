import { NextResponse } from "next/server";
import { issueSignedToken } from "@vercel/blob";
import { handleUploadPresigned, type HandleUploadPresignedBody } from "@vercel/blob/client";
import { getAdmin } from "@/lib/auth/guard";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MB = 1024 * 1024;

const LIMITS = {
  image: { types: IMAGE_TYPES, max: 8 * MB },
  pdf: { types: ["application/pdf"], max: 25 * MB },
} as const;

/**
 * Subida directa del navegador a Vercel Blob. Aquí solo se concede el permiso:
 * únicamente con sesión de superadmin y limitando tipo y tamaño del archivo.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as HandleUploadPresignedBody | null;
  if (!body || body.type !== "blob.generate-presigned-url") {
    return NextResponse.json({ error: "Petición no válida." }, { status: 400 });
  }
  if (!(await getAdmin())) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  try {
    const json = await handleUploadPresigned({
      body,
      request,
      getSignedToken: async (pathname, clientPayload) => {
        const limit = clientPayload === "pdf" ? LIMITS.pdf : LIMITS.image;
        const allowedContentTypes = [...limit.types];
        const token = await issueSignedToken({
          pathname,
          operations: ["put"],
          allowedContentTypes,
          maximumSizeInBytes: limit.max,
        });
        return {
          token,
          urlOptions: { allowedContentTypes, maximumSizeInBytes: limit.max, addRandomSuffix: true },
        };
      },
    });
    return NextResponse.json(json);
  } catch (err) {
    console.error("upload", err);
    return NextResponse.json({ error: "No se pudo preparar la subida." }, { status: 400 });
  }
}
