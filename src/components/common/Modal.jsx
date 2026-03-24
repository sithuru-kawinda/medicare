import { useEffect } from "react";
import { Icon } from "./Icon";
import { PATHS } from "./Icon";

export const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = {
    sm: { width: "min(90%, 400px)" },
    md: { width: "min(90%, 500px)" },
    lg: { width: "min(90%, 700px)" },
    xl: { width: "min(90%, 900px)" }
  };

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.5)",
          zIndex: 1999,
          animation: "fadeIn 0.2s ease"
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: sizes[size].width,
          maxHeight: "90vh",
          background: "white",
          borderRadius: "clamp(20px, 5vw, 24px)",
          boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
          zIndex: 2000,
          animation: "modalSlideIn 0.3s ease",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "clamp(16px, 4vw, 20px) clamp(20px, 5vw, 24px)",
            borderBottom: "1px solid #e2e8f0",
            background: "white"
          }}
        >
          <h3 style={{
            fontSize: "clamp(18px, 5vw, 20px)",
            fontWeight: 700,
            color: "#0f172a",
            margin: 0
          }}>
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: "#f1f5f9",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#e2e8f0"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#f1f5f9"; }}
          >
            <Icon path={PATHS.x} size={18} color="#64748b" />
          </button>
        </div>
        <div
          style={{
            padding: "clamp(20px, 5vw, 24px)",
            overflowY: "auto",
            flex: 1
          }}
        >
          {children}
        </div>
      </div>
      <style>{`
        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: translate(-50%, -45%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
};