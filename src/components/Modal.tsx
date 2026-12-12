import { useEffect } from "react";
import { createPortal } from "react-dom";
import { LuX } from "react-icons/lu";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    // black overlay
    <div
      className="fixed inset-0 bg-black/30 z-60 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="card p-4 w-full max-w-md m-page"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-subheading font-display">{title}</h2>
          <button
            className="p-3 -m-3 rounded-lg text-muted hover:text-dark hover:bg-neutral-100 cursor-pointer"
            onClick={onClose}
          >
            <LuX size={18} />
          </button>
        </div>

        {children}
      </div>
    </div>,
    document.body,
  );
}
