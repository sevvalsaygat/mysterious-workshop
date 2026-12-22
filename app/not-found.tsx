import type { Metadata } from "next";

import { Button, PageIntro } from "@app/components";

// No canonical: a missing page has no address of its own to point to
export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  alternates: { canonical: null },
};

const NotFoundPage: React.FC = () => {
  return (
    <PageIntro
      label="(404)"
      note="Sayfa bulunamadı"
      title="Bu sayfa"
      titleEnd={
        <span className="flex flex-wrap items-center gap-x-[0.18em] text-muted-light">
          <span
            aria-hidden="true"
            className="size-[0.12em] flex-none rounded-full bg-terracotta"
          />
          fırında kalmış.
        </span>
      }
      lead="Aradığın sayfa taşınmış ya da hiç var olmamış olabilir. Buradan devam edebilirsin:"
      actions={
        <>
          <Button href="/" title="Ana sayfa" variant="outline-light" />
          <Button href="/workshops" title="Atölyeler" variant="outline-light" />
        </>
      }
    />
  );
};

export default NotFoundPage;
