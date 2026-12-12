import { createContext } from "react";
import { BootstrapContextValue } from "../model/bootstrap.types";


const BootstraptContext = createContext<BootstrapContextValue | undefined>(undefined)


interface BootstrapProviderProps {
  children: React.ReactNode
}

function BootstrapProvider({
  children
}: BootstrapProviderProps) {



}

export default BootstrapProvider;