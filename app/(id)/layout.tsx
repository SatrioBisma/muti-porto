import type { ReactNode } from "react";
import { metadataFor, Shell } from "@/components/Shell";
import { id } from "@/content/id";

export { viewport } from "@/components/Shell";
export const metadata = metadataFor(id);

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="id">{children}</Shell>;
}
