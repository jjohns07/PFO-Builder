import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Brand } from "@/components/brand";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-8 px-5 py-12">
      <Link href="/" aria-label="Folio overview" className="self-center"><Brand /></Link>
      <EmptyState icon={Compass} badge="404 · Page not found" title="A little off the beaten path." description="This page may have moved, or the address isn’t quite right. Your workspace is a good place to start again.">
        <ButtonLink href="/"><ArrowLeft aria-hidden="true" /> Back to your workspace</ButtonLink>
      </EmptyState>
    </main>
  );
}
