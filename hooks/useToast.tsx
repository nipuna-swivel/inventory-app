"use client";

import { Snackbar, Alert } from "@mui/material";
import { useEffect, useState, useCallback } from "react";
import { useAppSelector } from "@/redux/hooks";

interface ToastContent {
  text: string;
  severity: "success" | "error";
}

type SliceSelector<T> = (state: any) => {
  message?: string | null;
  error?: string | null;
};

export const useToast = <T = any,>(sliceSelector: SliceSelector<T>) => {
  const { message, error } = useAppSelector(sliceSelector);

  const [open, setOpen] = useState(false);
  const [content, setContent] = useState<ToastContent>({
    text: "",
    severity: "success",
  });

  useEffect(() => {
    if (error) {
      setContent({ text: error, severity: "error" });
      setOpen(true);
    } else if (message) {
      setContent({ text: message, severity: "success" });
      setOpen(true);
    }
  }, [error, message]);

  const handleClose = () => {
    setOpen(false);
  };

  // Stable Toast component (never recreates on re-render)
  const Toast = useCallback(() => {
    if (!content.text) return null;

    return (
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleClose}
          severity={content.severity}
          sx={{ width: "100%" }}
        >
          {content.text}
        </Alert>
      </Snackbar>
    );
  }, [open, content]);

  return { Toast };
};
