import { BootstrapState } from "./bootstrap.types";

export type BootstrapAction =
  | { type: 'BOOTSTRAP_START' }
  | { type: 'BOOTSTRAP_SUCCESS' }
  | { type: 'BOOTSTRAP_ERROR'; error: string };

export const initialBootstrapState: BootstrapState = {
  status: 'idle',
  error: null
}

export function bootstrapReducer(state: BootstrapState, action: BootstrapAction): BootstrapState {
  switch (action.type) {
    case 'BOOTSTRAP_START':
      return {
        ...state,
        status: 'loading'
      }

    case 'BOOTSTRAP_SUCCESS':
      return {
        ...state,
        status: 'ready',
        error: null
      }

    case 'BOOTSTRAP_ERROR':
      return {
        ...state,
        status: 'error',
        error: action.error
      }

    default:
      return state
  }
}