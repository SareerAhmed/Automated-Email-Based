import { connection } from "next/server";
import pkg from "../../../../package.json";

/**
 * Liveness check used by Vercel deploy checks, uptime monitors and the
 * Day 3 "first deployment" milestone. Always dynamic so it reflects the
 * running deployment, never a build-time snapshot.
 */
export async function GET() {
  await connection();

  return Response.json(
    {
      ok: true,
      version: pkg.version,
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null,
      env: process.env.VERCEL_ENV ?? process.env.NODE_ENV,
      time: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
