"use client";

import { useActionState, useEffect, useRef } from "react";

import { requestBooking, type BookingState } from "@app/actions/booking";
import Button from "@app/components/Button";
import Form from "@app/components/Form";
import type { WorkshopGroup } from "@app/types";

type BookingFormPropTypes = {
  slug: string;
  price: string;
  groups: WorkshopGroup[];
};

const INITIAL_STATE: BookingState = { status: "idle", errors: {}, values: {} };

const BookingForm: React.FC<BookingFormPropTypes> = ({
  slug,
  price,
  groups,
}) => {
  const [state, formAction, isPending] = useActionState(
    requestBooking.bind(null, slug),
    INITIAL_STATE,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const { errors, values } = state;
  const selected = values.group || groups.find((group) => !group.isFull)?.id;

  // Take keyboard and screen reader users to the first problem, or to the result.
  useEffect(() => {
    if (state.status === "error") {
      formRef.current
        ?.querySelector<HTMLElement>(
          "[aria-invalid=true], [data-invalid=true]:enabled",
        )
        ?.focus();
    }
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col gap-4 outline-none"
      >
        <h2
          id="booking-title"
          className="font-serif text-[clamp(30px,2.8vw,40px)] leading-[1.1] font-light"
        >
          Teşekkürler!
        </h2>
        <p className="leading-[1.65] text-cream-dim">{state.message}</p>
        <p className="border-t border-cream/20 pt-4 text-[13px] leading-[1.6] text-muted-light">
          Sırlı Atölye hayali bir marka, bu site bir portfolyo projesi.
          Bilgilerin kaydedilmedi ve kimseye gönderilmedi.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="flex flex-col gap-7"
    >
      <div className="flex flex-col gap-2.5">
        <h2
          id="booking-title"
          className="font-serif text-[clamp(30px,2.8vw,40px)] leading-[1.1] font-light"
        >
          Yer ayırt
        </h2>
        <p className="text-[15px] leading-[1.6] text-muted-light">
          Bir grup seç, bilgilerini bırak. En geç bir iş günü içinde dönüş
          yapıyoruz.
        </p>
      </div>

      <fieldset className="@container flex min-w-0 flex-col gap-3">
        <legend className="mb-3 text-[13px] text-muted-light">Grup</legend>
        {/* @max: stacks by the width of the card, not of the screen */}
        {groups.map((group) => (
          <label
            key={group.id}
            className="relative flex cursor-pointer items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-cream/40 px-4 py-3.5 text-[15px] transition-colors duration-250 has-checked:border-cream has-checked:bg-cream has-checked:text-earth has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cream has-disabled:cursor-not-allowed has-disabled:opacity-60 @max-[400px]:flex-col @max-[400px]:items-start"
          >
            <input
              type="radio"
              name="group"
              value={group.id}
              defaultChecked={group.id === selected}
              disabled={group.isFull}
              data-invalid={Boolean(errors.group)}
              aria-describedby={errors.group ? "group-error" : undefined}
              className="sr-only"
            />
            <span className="font-semibold">{group.title}</span>
            <span className="text-[13px]">{group.detail}</span>
          </label>
        ))}
        {errors.group && (
          <p id="group-error" className="text-[13px] font-semibold">
            {errors.group}
          </p>
        )}
      </fieldset>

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
      <Form.Input
        name="phone"
        label="Telefon (isteğe bağlı)"
        type="tel"
        autoComplete="tel"
        defaultValue={values.phone}
        error={errors.phone}
      />
      <Form.Textarea
        name="note"
        label="Not (isteğe bağlı)"
        placeholder="Örneğin: iki kişiyiz, hediye kartı istiyorum"
        defaultValue={values.note}
      />
      <Form.Checkbox
        name="consent"
        label="Kişisel verilerimin başvurumu yanıtlamak için işlenmesini kabul ediyorum."
        required
        defaultChecked={Boolean(values.consent)}
        error={errors.consent}
      />

      <div className="flex flex-col gap-3.5 border-t border-cream/20 pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm text-muted-light">Kişi başı</span>
          <strong className="text-xl">{price}</strong>
        </div>
        <Button
          type="submit"
          title={isPending ? "Gönderiliyor" : "Yer ayırt"}
          variant="terracotta"
          size="lg"
          disabled={isPending}
          className="w-full cursor-pointer justify-center disabled:cursor-wait"
        />
        <p className="text-center text-[13px] text-muted-light">
          Ödeme ilk derste, atölyede alınır.
        </p>
      </div>
    </form>
  );
};

export default BookingForm;
