// "use client";
// import { Snackbar, Alert } from "@mui/material";
// import React from "react";
// import { useEffect, useState } from "react";
// import { useAppSelector } from "@/redux/hooks";


// interface ToastContent {
//   text: string;
//   severity: "success" | "error";
// }

// type SliceSelector<T> = (state: any) => {
//   message?: string | null;
//   error?: string | null;
// };

// export const useToast = <T = any>(sliceSelector: SliceSelector<T>) => {
//   const { message, error } = useAppSelector(sliceSelector);
//   const [open, setOpen] = useState(false);
//   const [content, setContent] = useState<ToastContent>({
//     text: "",
//     severity: "success",
//   });

//   useEffect(() => {
//     if (error) {
//       setContent({ text: error, severity: "error" });
//       setOpen(true);
//     } else if (message) {
//       setContent({ text: message, severity: "success" });
//       setOpen(true);
//     }
//   }, [error, message]);

//   const handleClose = () => setOpen(false);

//   const Toast = () => (
//     <Snackbar
//       open={open}
//       autoHideDuration={4000}
//       onClose={handleClose}
//       anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
//     >
//       <Alert
//         onClose={handleClose}
//         severity={content.severity}
//         sx={{ width: "100%" }}
//       >
//         {content.text}
//       </Alert>
//     </Snackbar>
//   );

//   return { Toast };
// };
