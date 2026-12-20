import type { Metadata } from "next";

import { PageIntro } from "@app/components";
import { SITE } from "@app/constants";
import { Workshops } from "@app/containers";

export const metadata: Metadata = {
  title: "Atölyeler",
  description:
    "Çark, elle şekillendirme, sırlama ve çocuk atölyesi: Moda, Kadıköy'de küçük gruplarla seramik kursları. Gün, saat, kontenjan ve fiyatlar.",
};

const WorkshopsPage: React.FC = () => {
  return (
    <>
      <PageIntro
        label="(Atölyeler)"
        note={`Küçük gruplar · ${SITE.address.district}`}
        title="Çarktan sırlamaya"
        titleEnd="seramik kursları."
        lead="Başlangıç seviyesinden sır tekniklerine kadar dört kurs. Gruplar en fazla 8 kişiyle sınırlı; kil, ekipman ve fırınlama ücrete dahil."
      />
      <Workshops.List />
      <Workshops.Process />
      <Workshops.Faq />
    </>
  );
};

export default WorkshopsPage;
