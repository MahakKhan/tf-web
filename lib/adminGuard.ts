import "server-only";
import { requireAdmin, sameOrigin } from "./auth";

/** Returns a Response to send back if the caller is not the signed-in admin; null when allowed. */
export async function guard(req: Request, write = false): Promise<Response | null> {
  if (write && !sameOrigin(req)) return Response.json({ ok: false, error: "Bad origin" }, { status: 403 });
  if (!(await requireAdmin())) return Response.json({ ok: false, error: "Not signed in" }, { status: 401 });
  return null;
}
