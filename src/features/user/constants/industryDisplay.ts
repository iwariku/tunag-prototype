import type { Industry, UserStatus } from '@/features/user/types';

export type IndustryDisplay = {
  label: string;
};

export const INDUSTRY_DISPLAY_MAP: Record<Industry, IndustryDisplay> = {
  restaurant: {
    label: '飲食',
  },
  logistics: {
    label: '物流',
  },
  beauty: {
    label: '美容',
  },
};

// 業種ごとにステータス変更モーダルで選択できるステータス。
// 「運転中」は物流のみ選択可能とする。
export const SELECTABLE_STATUSES_MAP: Record<Industry, UserStatus[]> = {
  restaurant: ['available', 'break', 'holiday'],
  logistics: ['available', 'break', 'holiday', 'driving'],
  beauty: ['available', 'break', 'holiday'],
};

// Object.entries は TS の仕様上キーを string に潰してしまうため、
// 実際に存在する Industry へ型を取り戻すために as を使用している。
export const INDUSTRY_ENTRIES = Object.entries(INDUSTRY_DISPLAY_MAP) as [
  Industry,
  IndustryDisplay,
][];
