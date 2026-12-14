'use client'

import useBootstrap from "@/app/providers/bootstrap-provider/lib/useBootstrap";
import styles from "./GlobalLoader.module.scss";
import { useEffect, useState } from "react";
import { Spinner } from "../../loaders/Spinner";

interface GlobalLoaderProps {
  className?: string;
}

function GlobalLoader({
  className = ''
}: GlobalLoaderProps) {
  const { isAppReady } = useBootstrap()

  if (isAppReady) return null

  const classes = [
    styles.globalLoader,
    className
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading application"
      className={classes}>
      <Spinner size='large' />
    </div>
  )
}
export default GlobalLoader;