"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";

// An email link with a button that copies the address, for visitors whose
// mailto links open the wrong app.
export default function CopyEmail({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    // Copying can be blocked (no permission, insecure context). The address
    // is still visible next to the button, so a failure needs no message.
    navigator.clipboard.writeText(address).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {},
    );
  };

  return (
    <span className="inline-flex items-center gap-1">
      <a
        href={`mailto:${address}`}
        className="hit-area -my-2 py-2 transition-colors hover:text-ink"
      >
        {address}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        className="hit-area -m-1 rounded p-2.5 transition-colors hover:text-ink"
      >
        {copied ? (
          <FiCheck aria-hidden className="text-accent" />
        ) : (
          <FiCopy aria-hidden />
        )}
      </button>
    </span>
  );
}
