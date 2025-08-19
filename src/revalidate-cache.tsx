"use client";

import { revalidateTagAction } from "./action";

export function RevalidateCache() {
  function handleClick() {
    revalidateTagAction();
  }

  return <button onClick={handleClick}>Revalidate</button>;
}
