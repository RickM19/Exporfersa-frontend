import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { cn } from "../../../lib/cn";
import Button from "../Button";
import { ModalContext, useModalContext } from "./ModalContext";

function Modal({ children, onOpenChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChange = (open) => {
    setIsOpen(open);
    onOpenChange?.(open);
  };

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        setIsOpen: handleOpenChange
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

function Trigger({ children, ...props }) {
  const { setIsOpen } = useModalContext();

  return (
    <span onClick={() => setIsOpen(true)} {...props}>
      {children}
    </span>
  );
}

function Close({ value, type = "secondary", ...props }) {
  const { setIsOpen } = useModalContext();

  return (
    <Button
      value={value}
      type={type}
      onClick={() => setIsOpen(false)}
      {...props}
    />
  );
}

function Header({ children, className }) {
  return <div className={cn("flex flex-col gap-2", className)}>{children}</div>;
}

function Title({ children, className }) {
  return <h2 className={cn("text-lg font-semibold", className)}>{children}</h2>;
}

function Description({ children, className }) {
  return <p className={cn("text-sm text-muted", className)}>{children}</p>;
}

function Footer({ children, className }) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end gap-3 mt-6",
        className
      )}
    >
      {children}
    </div>
  );
}

function Action({
  value,
  type = "destructive",
  onClick,
  loading = false,
  disabled = false,
  ...props
}) {
  const { setIsOpen } = useModalContext();

  const handleAction = async () => {
    if (loading || disabled) return;

    try {
      const result = await onClick?.();

      if (result !== false) {
        setIsOpen(false);
      }
    } catch {
      // Mantém o modal aberto em caso de erro.
    }
  };

  return (
    <Button
      value={loading ? "Aguarde..." : value}
      type={type}
      disabled={loading || disabled}
      onClick={handleAction}
      {...props}
    />
  );
}

function Content({ children, className }) {
  const { isOpen, setIsOpen } = useModalContext();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          setIsOpen(false);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "w-full max-w-md rounded-xl bg-white p-6 shadow-lg",
          className
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

Modal.Trigger = Trigger;
Modal.Content = Content;
Modal.Header = Header;
Modal.Title = Title;
Modal.Description = Description;
Modal.Footer = Footer;
Modal.Close = Close;
Modal.Action = Action;

export default Modal;
