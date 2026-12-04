export type Loaded<T> =
  { status: 'loading' } | { status: 'failed' } | { status: 'ready'; value: T }
