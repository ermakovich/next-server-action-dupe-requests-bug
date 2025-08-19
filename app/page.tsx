import { RevalidateCache } from "@/src/revalidate-cache";
import { ComponentWithFetch } from "../src/component-with-fetch";

export default function Home() {
  return (
    <>
      <ul>
        {[...Array(5)].map((_, index) => (
          <li key={index}>
            <ComponentWithFetch />
          </li>
        ))}
      </ul>

      <p>
        <RevalidateCache />
      </p>
    </>
  );
}
