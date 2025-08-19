import { sleep } from "@/src/lib/sleep";

export async function POST() {
  // simulating some work
  await sleep(500);

  return Response.json({ now: Date.now() });
}
