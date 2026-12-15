import ProfileView from '../../src/ProfileView.vue';
import { dataOr, failure, load, loading, success } from '../../src/remote-resource';
import type { RemoteResource } from '../../src/remote-resource';

interface User {
  name: string;
}

const ok: RemoteResource<User> = success({ name: 'Nina' });

export const states: RemoteResource<User>[] = [loading(), ok, failure('Offline')];
export const fallback: User = dataOr(ok, { name: 'Guest' });
export const loaded: Promise<RemoteResource<number>> = load(async () => 42);

export function label(resource: RemoteResource<User>): string {
  if (resource.status === 'success') return resource.data.name;
  if (resource.status === 'error') return resource.error;
  return 'Loading';
}

type ViewProps = InstanceType<typeof ProfileView>['$props'];
export const view: ViewProps = { resource: loading(), onRetry: () => undefined };

// @ts-expect-error data can be read only after checking for success
export const early = ok.data;

// @ts-expect-error a success needs data
export const noData: RemoteResource<User> = { status: 'success' };

// @ts-expect-error an error has a message, not data
export const errorWithData: RemoteResource<User> = { status: 'error', data: { name: 'Nina' } };

// @ts-expect-error status is loading, success or error
export const idle: RemoteResource<User> = { status: 'idle' };

// @ts-expect-error data keeps its type
export const wrongData: RemoteResource<User> = success(42);

// @ts-expect-error the fallback has the same type as data
dataOr(ok, 'Guest');

// @ts-expect-error a failure takes a message string
failure(new Error('Offline'));

// @ts-expect-error the view needs a resource of a Profile
export const wrongView: ViewProps = { resource: success({ title: 'Profile' }) };
