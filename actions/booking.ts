"use server";

import { WORKSHOPS } from "@app/data";
import { getUpcomingGroups } from "@app/lib/groups";

export type BookingField =
  "group" | "name" | "email" | "phone" | "note" | "consent";

export type BookingState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors: Partial<Record<BookingField, string>>;
  values: Partial<Record<BookingField, string>>; // refills the form after an error
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Checks the form on the server. First version: nothing is stored or e-mailed.
export const requestBooking = async (
  slug: string,
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> => {
  const read = (field: BookingField) =>
    String(formData.get(field) ?? "")
      .trim()
      .slice(0, 1000);

  const values = {
    group: read("group"),
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    note: read("note"),
    consent: read("consent"),
  };
  const errors: BookingState["errors"] = {};

  const workshop = WORKSHOPS.find((item) => item.slug === slug);
  const group =
    workshop &&
    getUpcomingGroups(workshop, new Date()).find(
      (item) => item.id === values.group && !item.isFull,
    );

  if (!group) errors.group = "Yer olan bir grup seç.";
  if (values.name.length < 2) errors.name = "Adını ve soyadını yaz.";
  if (!EMAIL_PATTERN.test(values.email))
    errors.email = "Geçerli bir e-posta adresi yaz.";
  if (values.phone && values.phone.replace(/\D/g, "").length < 10)
    errors.phone = "Telefon numarası en az 10 haneli olmalı.";
  if (!values.consent) errors.consent = "Devam etmek için onay vermelisin.";

  if (!workshop || !group || Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  return {
    status: "success",
    message: `${workshop.name} için talebin hazır: ${group.title}.`,
    errors: {},
    values: {},
  };
};
