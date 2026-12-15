import ConfirmModal from '../../src/ConfirmModal.vue';
import type { ConfirmResult } from '../../src/types';

type Props = InstanceType<typeof ConfirmModal>['$props'];

export const full: Props = { title: 'Archive draft', confirmLabel: 'Archive', requireReason: true };
export const short: Props = { title: 'Archive draft' };
export const handlers: Props = {
  title: 'Archive draft',
  onConfirm: (result: ConfirmResult) => result.reason,
  onCancel: () => undefined,
};

// @ts-expect-error title is required
export const noTitle: Props = {};

// @ts-expect-error title is a string
export const numberTitle: Props = { title: 42 };

// @ts-expect-error requireReason is a boolean
export const textFlag: Props = { title: 'Archive draft', requireReason: 'yes' };

// @ts-expect-error confirm sends a ConfirmResult, not a string
export const wrongConfirm: Props = { title: 'Archive draft', onConfirm: (result: string) => result };

// @ts-expect-error cancel sends nothing
export const wrongCancel: Props = { title: 'Archive draft', onCancel: (reason: string) => reason };

const result: ConfirmResult = { accepted: true, reason: '' };
// @ts-expect-error a confirm result is always accepted: true
export const rejected: ConfirmResult = { ...result, accepted: false };
