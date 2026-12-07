import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";

/** Call after any admin change so public pages show it immediately. */
export function refreshSite() {
  revalidateTag("content", { expire: 0 });
  revalidatePath("/", "layout");
}
