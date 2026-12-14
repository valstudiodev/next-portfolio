'use client'

import { useContext } from "react";
import { BootstrapContext } from "../ui/BootstrapProvider";


function useBootstrap() {
  const context = useContext(BootstrapContext)

  if (context === null) {
    throw new Error("useBootstrap must be used within BootstrapProvider");
  }

  return context
}

export default useBootstrap;