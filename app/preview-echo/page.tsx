import type { Metadata } from "next";
import { readLocalCmsStore } from "@/lib/cms/local-store";
import { EchoStudioPreviewClient } from "@/components/preview/EchoStudioPreviewClient";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PreviewEchoPage() {
  const store = await readLocalCmsStore();
  return <EchoStudioPreviewClient store={store} />;
}
