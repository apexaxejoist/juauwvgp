import type { Metadata } from "next";
import { Messenger } from "@/components/messenger";
import { findTeaching } from "@/components/teachings";

export const metadata: Metadata = { title: "Личный диалог" };

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ path?: string | string[] }>;
}) {
  const params = await searchParams;
  const teaching = findTeaching(
    typeof params.path === "string" ? params.path : undefined,
  );
  return <Messenger invitation={teaching?.name.replace("\n", " ")} />;
}
