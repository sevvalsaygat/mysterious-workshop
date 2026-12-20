"use server";

import { isEmail, readField } from "@app/lib/validation";

export type ContactField =
  "topic" | "product" | "name" | "email" | "message" | "consent";

export type ContactState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors: Partial<Record<ContactField, string>>;
  values: Partial<Record<ContactField, string>>; // refills the form after an error
};

// Checks the form on the server. First version: nothing is stored or e-mailed.
export const sendMessage = async (
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> => {
  const read = (field: ContactField) => readField(formData, field);

  const values = {
    topic: read("topic"),
    product: read("product"),
    name: read("name"),
    email: read("email"),
    message: read("message"),
    consent: read("consent"),
  };
  const errors: ContactState["errors"] = {};
  const isAboutProduct = values.topic === "product";

  // The product field is hidden for other topics, so it only counts for this one.
  if (isAboutProduct && !values.product)
    errors.product = "Hangi ürünü sorduğunu yaz.";
  if (values.name.length < 2) errors.name = "Adını ve soyadını yaz.";
  if (!isEmail(values.email)) errors.email = "Geçerli bir e-posta adresi yaz.";
  if (values.message.length < 10)
    errors.message = "Mesajın en az 10 karakter olmalı.";
  if (!values.consent) errors.consent = "Devam etmek için onay vermelisin.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  return {
    status: "success",
    message: isAboutProduct
      ? `${values.product} hakkındaki mesajın hazır.`
      : "Mesajın hazır.",
    errors: {},
    values: {},
  };
};
