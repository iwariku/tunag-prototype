export type Industry = 'restaurant' | 'logistics' | 'beauty';

export type UserStatus = 'available' | 'break' | 'holiday' | 'driving';

export type User = {
  id: string;
  name: string;
  industry: Industry;
  status: UserStatus;
  updatedAt: Date;
};
