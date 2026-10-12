import React, { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

// Overlay dialog: closes on Escape, backdrop click or the close button; locks page scroll
// and returns focus to whatever opened it.
const Modal = ({ title, subtitle, wide = false, className = "", onClose, children }) => {
  const titleId = useId();
  const closeRef = useRef(null);

  useEffect(() => {
    const opener = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <div className={`at-overlay ${className}`.trim()} onClick={onClose}>
      <div
        className={`at-modal${wide ? " is-wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="at-modal-head">
          <div>
            <h2 id={titleId}>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button ref={closeRef} type="button" className="at-icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="at-modal-body">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
