"use client";

import { useActionState } from "react";

import { sendMessage, type ContactState } from "@app/actions/contact";
import Button from "@app/components/Button";
import Form from "@app/components/Form";
import { useFocusFirstError } from "@app/lib/useFocusFirstError";

type ContactFormPropTypes = { product?: string };

const TOPICS = [
  { value: "workshop", label: "Kurs" },
  { value: "product", label: "Ürün" },
  { value: "custom", label: "Özel sipariş" },
  { value: "other", label: "Diğer" },
];

const INITIAL_STATE: ContactState = { status: "idle", errors: {}, values: {} };

const ContactForm: React.FC<ContactFormPropTypes> = ({ product }) => {
  const [state, formAction, isPending] = useActionState(
    sendMessage,
    INITIAL_STATE,
  );
  const formRef = useFocusFirstError(state);
  const { errors, values } = state;

  if (state.status === "success") {
    return <Form.Success message={state.message ?? ""} />;
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      aria-label="İletişim formu"
      className="group flex flex-col gap-8"
    >
      <Form.Chips
        name="topic"
        legend="Konu"
        options={TOPICS}
        defaultValue={values.topic || (product ? "product" : "workshop")}
      />

      {/* Only visible while the topic is "Ürün" */}
      <div className="hidden group-has-[[value=product]:checked]:block">
        <Form.Input
          name="product"
          label="Sorduğun ürün"
          defaultValue={values.product ?? product}
          hint={product && "Koleksiyondan geldin, ürün adı hazır."}
          error={errors.product}
        />
      </div>

      <div className="grid gap-x-6 gap-y-7 min-[640px]:grid-cols-2">
        <Form.Input
          name="name"
          label="Ad soyad"
          autoComplete="name"
          required
          defaultValue={values.name}
          error={errors.name}
        />
        <Form.Input
          name="email"
          label="E-posta"
          type="email"
          autoComplete="email"
          required
          defaultValue={values.email}
          error={errors.email}
        />
      </div>

      <Form.Textarea
        name="message"
        label="Mesaj"
        rows={4}
        required
        placeholder={
          product
            ? "Merhaba, bu üründen iki tane daha var mı?"
            : "Merhaba, bir sorum var…"
        }
        defaultValue={values.message}
        error={errors.message}
      />
      <Form.Checkbox
        name="consent"
        label="Kişisel verilerimin mesajımı yanıtlamak için işlenmesini kabul ediyorum."
        required
        defaultChecked={Boolean(values.consent)}
        error={errors.consent}
      />

      <Button
        type="submit"
        title={isPending ? "Gönderiliyor" : "Gönder"}
        variant="terracotta"
        size="lg"
        disabled={isPending}
        className="cursor-pointer self-start disabled:cursor-wait"
      />
    </form>
  );
};

export default ContactForm;
