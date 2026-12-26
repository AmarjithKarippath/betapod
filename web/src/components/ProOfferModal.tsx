import { useEffect } from "react";
import { createPortal } from "react-dom";
import { ProHeaderArt } from "./ProHeaderArt";

export const PRO_CHECKOUT_URL =
  "https://checkout.dodopayments.com/buy/pdt_0NtFSRpZOKNwu4xExTOxL?quantity=1";

type Props = {
  /** Called when the owner dismisses the offer (or after opening checkout). */
  onClose: () => void;
};

/** Shown once, right after a new listing is created, before the share popup. */
export function ProOfferModal({ onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-title"
    >
      <div
        className="card w-full max-w-md overflow-hidden max-h-[calc(100vh-2rem)] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <ProHeaderArt className="block w-full h-auto" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/25 text-white text-xl leading-none hover:bg-black/40 flex items-center justify-center"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="p-6">
          <h2 id="pro-title" className="text-lg font-semibold mb-3">
            🎉 Your app is listed now!
          </h2>

          <div className="rounded-lg bg-brand-50 border border-brand-500/20 p-4 mb-4">
            <p className="text-sm font-semibold text-brand-700 mb-1">
              BetaPod Pro: testing on autopilot 🚀
            </p>
            <p className="text-sm text-slate-700">
              One-time payment. No more finding testers or following up with them for feedback
              before you can launch on the Play Store.
            </p>
          </div>

          <ul className="text-sm text-slate-700 space-y-2 mb-5">
            <li>✅ You focus on building and distribution.</li>
            <li>
              ✅ The BetaPod team handles testing and compliance with Google Play's testing
              requirements.
            </li>
          </ul>

          <p className="text-sm font-medium text-slate-900 mb-3">Interested?</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <a
              href={PRO_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="btn-primary flex-1 text-center"
            >
              Yes, get Pro →
            </a>
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Not now
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
