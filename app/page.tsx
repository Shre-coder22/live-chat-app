import { currentUser } from "@clerk/nextjs/server";
import Header from "@/components/Header";

export default async function Home() {
  const user = await currentUser();

  return (
    <div className="p-6">
      <Header firstName={user?.firstName || ""} />
    </div>
  );
}