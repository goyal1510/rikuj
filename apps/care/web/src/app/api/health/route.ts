import { healthResponseSchema } from "@rikuj/care-contracts/health";
export const dynamic = "force-dynamic";
/** Public liveness only; no environment, dependency or database details. */
export function GET() {
  return Response.json(
    healthResponseSchema.parse({ service: "rikuj-care", status: "ok" }),
    {
      headers: { "Cache-Control": "no-store" },
    },
  );
}
