import { useEffect, useRef } from "react";

// Moves the focus to the first invalid field whenever the form comes back with errors.
export const useFocusFirstError = (state: { status: string }) => {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status !== "error") return;

    formRef.current
      ?.querySelector<HTMLElement>(
        "[aria-invalid=true], [data-invalid=true]:enabled",
      )
      ?.focus();
  }, [state]);

  return formRef;
};
