import type { Metadata } from "next";

import { PageIntro } from "@app/components";
import { Collection } from "@app/containers";

export const metadata: Metadata = {
  title: "Koleksiyon",
  description:
    "Elle şekillenmiş kase, kupa, tabak ve vazolar. Beğendiğin parçayı bize sor; varsa ayıralım, yoksa benzerini yapalım.",
};

const CollectionPage: React.FC = () => {
  return (
    <>
      <PageIntro
        label="(Koleksiyon)"
        note="Her parça tek"
        title="Kase, kupa,"
        titleEnd="tabak ve vazo."
        lead="Her parça atölyede elle şekilleniyor ve kendi fırınımızda pişiyor. Online satış yapmıyoruz: beğendiğin parçayı bize sor, varsa ayıralım, yoksa benzerini yapalım."
      />
      <Collection.Products />
      <Collection.CustomOrder />
    </>
  );
};

export default CollectionPage;
