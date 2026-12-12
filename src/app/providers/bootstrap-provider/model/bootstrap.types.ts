export type BootstrapStatus =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'exiting'
  | 'active'
  | 'error';

export type BootstrapTaskPriority =
  | 'required'
  | 'optional';

export interface BootstrapTaskConfig {
  priority: BootstrapTaskPriority;
  execute: () => Promise<void>;
}

export type BootstrapTaskStatus =
  | 'pending'
  | 'loading'
  | 'fulfilled'
  | 'rejected'
  | 'skipped';

export type BootstrapTask =
  | 'critical-data'
  | 'fonts'
  | 'hero-resources'
  | 'client-initialization'
  | 'animations'
  | 'required-resources';

export interface BootstrapTaskState {
  status: BootstrapTaskStatus;
  error?: unknown;
}

export interface BootstrapTaskResult {
  taskName: BootstrapTask;
  status: BootstrapTaskStatus;
  error?: unknown;
}

export type BootstrapTasks = Record<
  BootstrapTask,
  BootstrapTaskState
>;

export interface BootstrapState {
  status: BootstrapStatus;
  tasks: BootstrapTasks;
}

export interface BootstrapContextValue {
  state: BootstrapState;
  isReady: boolean;
}

export const initialBootstrapState: BootstrapState = {
  status: 'idle',

  tasks: {
    'animations': { status: 'pending' },
    'client-initialization': { status: 'pending' },
    'critical-data': { status: 'pending' },
    'fonts': { status: 'pending' },
    'hero-resources': { status: 'pending' },
    'required-resources': { status: 'pending' }
  }
}

export interface BootstrapResult {
  status: 'ready' | 'error';
  tasks: BootstrapTaskResult[];
}

export type UpdateTask = (
  taskName: BootstrapTask,
  taskState: BootstrapTaskState
) => void;

export type UpdateStatus = (status: BootstrapStatus) => void;