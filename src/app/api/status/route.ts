const APP_STATUS = "https://uabc.app/api/status";

export async function GET() {
  const response = await fetch(APP_STATUS, { cache: "no-store" });
  return new Response(await response.text(), {
    status: response.status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": response.headers.get("Content-Type") ?? "application/json",
    },
  });
}
