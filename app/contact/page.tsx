import type { Metadata } from "next";

import { PageIntro } from "@app/components";
import { SITE } from "@app/constants";
import { Contact } from "@app/containers";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Kurslar, ürünler ya da özel siparişler için Sırlı Atölye'ye yaz. Moda, Kadıköy'deki adresimiz ve çalışma saatlerimiz.",
};

const ContactPage: React.FC = () => {
  return (
    <>
      <PageIntro
        label="(İletişim)"
        note={SITE.address.district}
        title="Bize yaz,"
        titleEnd="atölyeye uğra."
        lead="Kurslar, ürünler ya da özel siparişler için formu doldur. En geç bir iş günü içinde dönüş yapıyoruz."
      />
      <Contact.Info />
      <Contact.Hours />
    </>
  );
};

export default ContactPage;
