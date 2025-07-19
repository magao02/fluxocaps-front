"use client";

import { Bounce, ToastContainer } from "react-toastify";

export function ToastifyContainer() {
  return (
    <ToastContainer
      pauseOnFocusLoss
      pauseOnHover
      autoClose={5000}
      closeOnClick={true}
      data-testid="toastify-container"
      hideProgressBar={false}
      newestOnTop={false}
      position="top-center"
      rtl={false}
      theme="light"
      transition={Bounce}
    />
  );
}
