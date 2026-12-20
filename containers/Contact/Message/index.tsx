"use client";

import { useSearchParams } from "next/navigation";

import ContactForm from "../ContactForm";

type MessagePropTypes = { products: { slug: string; name: string }[] };

// Reads ?product= from the address, so "Bu ürünü sor" opens the form with the name filled in.
const Message: React.FC<MessagePropTypes> = ({ products }) => {
  const slug = useSearchParams().get("product");
  const product = products.find((item) => item.slug === slug)?.name;

  return <ContactForm key={product} product={product} />;
};

export default Message;
