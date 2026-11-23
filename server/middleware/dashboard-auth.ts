import { createHash, timingSafeEqual } from "node:crypto";

export default defineEventHandler((event) => {
  const path = event.path.split("?", 1)[0]!
    .replace(/%[0-9a-f]{2}/gi, (byte) => String.fromCharCode(parseInt(byte.slice(1), 16)))
    .replace(/\/+$/, "")
    .toLowerCase();
  if (path !== "/dashboard" && !path.startsWith("/dashboard/")) return;

  setResponseHeader(event, "Cache-Control", "private, no-store");
  const { dashboardUsername, dashboardPassword } = useRuntimeConfig(event);
  const auth = getRequestHeader(event, "authorization")?.match(/^Basic ([A-Za-z0-9+/]+={0,2})$/i);

  if (dashboardUsername && !dashboardUsername.includes(":") && dashboardPassword && auth?.[1]) {
    const digest = (value: Buffer | string) => createHash("sha256").update(value).digest();
    const actual = digest(Buffer.from(auth[1], "base64"));
    const expected = digest(`${dashboardUsername}:${dashboardPassword}`);
    if (timingSafeEqual(actual, expected)) return;
  }

  setResponseHeader(event, "WWW-Authenticate", 'Basic realm="Dashboard", charset="UTF-8"');
  throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
});
