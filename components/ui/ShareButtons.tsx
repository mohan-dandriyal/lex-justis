"use client";

import { Check, Link as LinkIcon } from "lucide-react";
import { useState } from "react";
import SocialIcon from "./SocialIcon";

/** Share links built from the canonical URL, plus a copy-link button. */
export default function ShareButtons({ url, title, label, copiedLabel }: { url: string; title: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const links = [
    { platform: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}` },
    { platform: "x", label: "X", href: `https://x.com/intent/post?url=${encoded}&text=${text}` },
    { platform: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{label}</p>
      <div className="mt-4 flex gap-2">
        {links.map((l) => (
          <a key={l.platform} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${l.label}`} className="flex h-10 w-10 items-center justify-center border border-wine/15 text-wine transition-colors hover:border-gold hover:bg-gold hover:text-white">
            <SocialIcon platform={l.platform} />
          </a>
        ))}
        <button type="button" onClick={copy} aria-label="Copy link" className="flex h-10 w-10 items-center justify-center border border-wine/15 text-wine transition-colors hover:border-gold hover:bg-gold hover:text-white">
          {copied ? <Check className="h-4 w-4" /> : <LinkIcon className="h-4 w-4" />}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 h-4 text-xs text-gold">
        {copied ? copiedLabel : ""}
      </p>
    </div>
  );
}
