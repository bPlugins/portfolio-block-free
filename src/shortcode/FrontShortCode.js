import { useRef, useState } from "react";
import { __ } from "@wordpress/i18n";
import "./FrontShortCode.scss";

const FrontShortCode = ({ shortCode }) => {
  const tooltip = useRef(null);
  const inputRef = useRef(null);
  const [copied, setCopied] = useState(false);

const handleCopy = (e) => {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }

  if (inputRef.current) {
    inputRef.current.select();
    inputRef.current.setSelectionRange(0, 99999);
  }

  const feedback = () => {
    setCopied(true);

    if (tooltip.current) {
      tooltip.current.textContent = __("Copied Successfully!", "portfolio-block");
      tooltip.current.classList.add("copied");
    }

    setTimeout(() => {
      setCopied(false);

      if (tooltip.current) {
        tooltip.current.textContent = __("Copy To Clipboard", "portfolio-block");
        tooltip.current.classList.remove("copied");
      }
    }, 1500);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(shortCode)
      .then(() => {
        feedback();
      })
      .catch((err) => {
        // eslint-disable-next-line no-console
        console.error("Clipboard API failed, trying fallback", err);
        fallbackCopy();
      });
  } else {
    fallbackCopy();
  }

  function fallbackCopy() {
    try {
      document.execCommand("copy");
      feedback();
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Fallback copy failed", err);
    }
  }
};

  return (
    <div className="pfbFrontShortCode">
      <div className="pfbFrontShortCodeInner">
        <div className="pfbFrontShortCodeInputWrapper">
          <span ref={tooltip} className="tooltip">
            {__("Copy To Clipboard", "portfolio-block")}
          </span>

          <div className="pfbFrontShortCodeInput">
            <input
              ref={inputRef}
              readOnly
              value={shortCode}
              onClick={handleCopy}
            />
          </div>

          <button
            type="button"
            className="pfbFrontShortCodeCopyBtn"
            onClick={handleCopy}
            aria-label={
              copied
                ? __("Shortcode copied", "portfolio-block")
                : __("Copy shortcode", "portfolio-block")
            }
          >
            {copied ? (
              "✓"
            ) : (
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>
        <div className="pfbFrontShortCodeHeader">
          <span>{__("Copy the shortcode and use it anywhere.", "portfolio-block")}</span>
        </div>
      </div>
    </div>
  );
};

export default FrontShortCode;
