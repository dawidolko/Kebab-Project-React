/*
 * A dialog on the native <dialog> element, which keeps focus inside, closes on Escape and
 * gives focus back. `side` makes it a drawer from the right, a full sheet or a bottom sheet.
 */
import React, { useEffect, useRef } from "react";
import { IconButton } from "./Button.js";

export default function Dialog({ open, onClose, title, side = "center", children, footer }) {
  const box = useRef(null);
  const heading = `dialog-${side}`;

  useEffect(() => {
    const dialog = box.current;
    if (!dialog || !dialog.showModal) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = box.current;
    if (!dialog) return undefined;
    const closed = () => onClose();
    /* A press on the element itself is a press on the backdrop, the content lies above it. */
    const pressed = (event) => {
      if (event.target === dialog) onClose();
    };
    dialog.addEventListener("close", closed);
    dialog.addEventListener("click", pressed);
    return () => {
      dialog.removeEventListener("close", closed);
      dialog.removeEventListener("click", pressed);
    };
  }, [onClose]);

  return (
    <dialog ref={box} className={`dialog dialog--${side}`} aria-labelledby={heading}>
      <div className="dialog__box">
        <div className="dialog__head">
          <h2 id={heading}>{title}</h2>
          <IconButton icon="close" label="Close" tip={false} onClick={onClose} />
        </div>
        <div className="dialog__body">{children}</div>
        {footer && <div className="dialog__foot">{footer}</div>}
      </div>
    </dialog>
  );
}
