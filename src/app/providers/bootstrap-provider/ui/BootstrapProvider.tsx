'use client'

import { createContext, useEffect, useReducer, useState } from "react";
import { BootstrapState } from "../model/bootstrap.types";
import { bootstrapReducer, initialBootstrapState } from "../model/bootstrapReducer";

interface BootstrapContextValue {
  state: BootstrapState;
  isAppReady: boolean;
}

export const BootstrapContext = createContext<BootstrapContextValue | null>(null)

interface BootstrapProviderProps {
  children: React.ReactNode
}

function BootstrapProvider({
  children
}: BootstrapProviderProps) {

  const [hasLoaderFinished, setHasLoaderFinished] = useState(false);

  const [state, dispatch] = useReducer(
    bootstrapReducer,
    initialBootstrapState
  )

  useEffect(() => {
    let isActive = true

    async function initializeBootstrap() {

      dispatch({
        type: 'BOOTSTRAP_START'
      })

      try {
        await document.fonts.ready

        if (!isActive) return

        dispatch({
          type: 'BOOTSTRAP_SUCCESS'
        })


      } catch (error: unknown) {
        if (!isActive) return

        const errorMessage = error instanceof Error
          ? error.message
          : 'Unknown bootstrap error'

        dispatch({
          type: 'BOOTSTRAP_ERROR',
          error: errorMessage
        })
      }
    }

    initializeBootstrap()

    return () => {
      isActive = false
    }

  }, [dispatch]);

  useEffect(() => {
    if (state.status !== 'ready') return

    const timeoutId = setTimeout(() => {
      setHasLoaderFinished(true)
    }, 3000)

    return () => clearTimeout(timeoutId)
  }, [state.status])

  const isAppReady = state.status === 'ready' && hasLoaderFinished;

  useEffect(() => {
    document.documentElement.dataset.appState = isAppReady
      ? 'ready'
      : 'loading'

    return () => {
      delete document.documentElement.dataset.appState
    }
  }, [isAppReady]);

  return (
    <BootstrapContext.Provider value={{ state, isAppReady }}>
      {children}
    </BootstrapContext.Provider>
  )
}

export default BootstrapProvider;