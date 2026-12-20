const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isEmail = (value: string) => EMAIL_PATTERN.test(value);

// Reads a text field of a submitted form: trimmed and limited in length.
export const readField = (formData: FormData, name: string) =>
  String(formData.get(name) ?? "")
    .trim()
    .slice(0, 1000);
