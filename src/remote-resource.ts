export type RemoteResource<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

export function loading(): RemoteResource<never> {
  return { status: 'loading' };
}

export function success<T>(data: T): RemoteResource<T> {
  return { status: 'success', data };
}

export function failure(error: string): RemoteResource<never> {
  return { status: 'error', error };
}

export async function load<T>(loader: () => Promise<T>): Promise<RemoteResource<T>> {
  try {
    return success(await loader());
  } catch (reason) {
    return failure(reason instanceof Error ? reason.message : 'Unknown error');
  }
}

export function dataOr<T>(resource: RemoteResource<T>, fallback: T): T {
  return resource.status === 'success' ? resource.data : fallback;
}
