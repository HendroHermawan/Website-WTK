import { readLocalCmsStore } from "@/lib/cms/local-store";
import { EchoStudioPreviewClient } from "@/components/preview/EchoStudioPreviewClient";

export const dynamic = "force-dynamic";

export default async function PreviewEchoPage() {
  const store = await readLocalCmsStore();
  return <EchoStudioPreviewClient store={store} />;
}
