import { notFound } from "next/navigation";
import WebglCheck from "./WebglCheck";

/**
 * Development-only WebGL diagnostics: open /dev/webgl on a phone to see why a
 * background effect does not draw there. Not served in production builds.
 */
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <WebglCheck />;
}
