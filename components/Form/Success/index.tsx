"use client";

import { useEffect, useRef } from "react";

type SuccessPropTypes = { id?: string; message: string };

// Replaces a form after it is sent; takes the focus so screen readers read it out.
const Success: React.FC<SuccessPropTypes> = ({ id, message }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => ref.current?.focus(), []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="flex flex-col gap-4 outline-none"
    >
      <h2
        id={id}
        className="font-serif text-[clamp(30px,2.8vw,40px)] leading-[1.1] font-light"
      >
        Teşekkürler!
      </h2>
      <p className="leading-[1.65]">{message}</p>
      <p className="border-t border-current/20 pt-4 text-[13px] leading-[1.6] text-current/80">
        Sırlı Atölye hayali bir marka, bu site bir portfolyo projesi. Bilgilerin
        kaydedilmedi ve kimseye gönderilmedi.
      </p>
    </div>
  );
};

export default Success;
