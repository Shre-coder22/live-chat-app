"use client";

import { UserButton } from "@clerk/nextjs";
import SyncUser from "./SyncUser";

export default function Header({ firstName }: { firstName: string }) {
  return (
    <div className="flex justify-between items-center">
      <h1>Welcome {firstName}</h1>
      <SyncUser />
      <UserButton />
    </div>
  );
}