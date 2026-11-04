"use client";

import { useRouter } from "next/navigation";
import Button from "../atoms/Button";

export const MainMenu = () => {
  const router = useRouter();

  return (
    <ul className="space-y-2">
      <li>
        <Button>Play</Button>
      </li>
      <li>
        <Button onClick={() => router.push("/rooms")}>Browse room</Button>
      </li>
    </ul>
  );
};
