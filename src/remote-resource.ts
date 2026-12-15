// TODO: describe one type with three states, so data exists only on success and a message only on error.
export type RemoteResource<T> = {
  status: string;
  data?: any;
  error?: any;
};

export function loading(): RemoteResource<any> {
  return { status: 'loading' };
}

export function success(data: any): RemoteResource<any> {
  return { status: 'success', data };
}

export function failure(error: any): RemoteResource<any> {
  return { status: 'error', error };
}

export async function load(loader: () => Promise<any>): Promise<RemoteResource<any>> {
  // TODO: a failed loader must become an error state, not a rejected promise.
  return success(await loader());
}

export function dataOr(resource: RemoteResource<any>, fallback: any): any {
  return resource.data || fallback;
}
