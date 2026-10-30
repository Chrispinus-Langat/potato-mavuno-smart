import { toast } from "sonner";
import AppLayout, { PageHeader } from "@/components/AppLayout";
import CommunitySection from "./CommunitySection";

export default function Community() {
  return (
    <AppLayout>
      <PageHeader eyebrow="Farmer network" title="Community" subtitle="Share stories, ask questions and learn from potato farmers across Kenya." />
      <CommunitySection notify={(m: string) => toast(m)} />
    </AppLayout>
  );
}