import { useEffect, useState } from "react";
import { GitHubIcon, XIcon } from "./BrandIcons";

// Change the key when the message changes, so people who dismissed the old one see it.
const STORAGE_KEY = "betapod_community_banner_dismissed_at";
const REAPPEAR_AFTER_DAYS = 14;
const X_URL = "https://x.com/AmarKarippath";
const GITHUB_URL = "https://github.com/AmarjithKarippath/betapod";

export function FollowBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setShow(true);
      return;
    }
    const dismissedAt = Number(raw);
    const daysSince = (Date.now() - dismissedAt) / (1000 * 60 * 60 * 24);
    if (daysSince > REAPPEAR_AFTER_DAYS) setShow(true);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="bg-brand-50 border-b border-brand-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-sm">
        <p className="text-slate-700">
          Want a new feature in BetaPod?{" "}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-700 hover:underline whitespace-nowrap"
          >
            <GitHubIcon className="inline-block h-4 w-4 mr-1 align-text-bottom" />
            Contribute on GitHub
          </a>{" "}
          and build it with the community. Updates:{" "}
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-700 hover:underline whitespace-nowrap"
          >
            <XIcon className="inline-block h-3.5 w-3.5 mr-1 align-[-2px]" />
            @AmarKarippath
          </a>{" "}
          on X.
        </p>
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="text-slate-400 hover:text-slate-700 text-lg leading-none flex-shrink-0"
        >
          ×
        </button>
      </div>
    </div>
  );
}
