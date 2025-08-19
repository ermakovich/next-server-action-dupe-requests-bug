import { CACHE_ONE_YEAR } from "next/dist/lib/constants";
import { headers } from "next/headers";

export async function ComponentWithFetch() {
  const headersList = await headers();
  const host = headersList.get("host");

  const response = await fetch("http://" + host + "/api/now", {
    method: "POST",
    cache: "force-cache",
    next: { revalidate: CACHE_ONE_YEAR, tags: ["now"] },
  });

  const { now } = await response.json();

  return <div>{now}</div>;
}
