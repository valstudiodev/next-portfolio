export type BootstrapStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'error';

export interface BootstrapState {
  status: BootstrapStatus;
  error: string | null;
}


