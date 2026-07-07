'use client';

import { useState } from 'react';
import { updateUserStatus } from '@/features/user/actions/updateUserStatus';
import { IndustryTabs } from '@/features/user/components/IndustryTabs';
import { StatusEditModal } from '@/features/user/components/StatusEditModal';
import { UserCard } from '@/features/user/components/UserCard';
import { mockUsers } from '@/features/user/mock/mock';
import type { Industry, UserStatus } from '@/features/user/types';

export default function Home() {
  const [users, setUsers] = useState(mockUsers);
  const [selectedIndustry, setSelectedIndustry] =
    useState<Industry>('restaurant');
  const [targetUserId, setTargetUserId] = useState<string | null>(null);

  const visibleUsers = users.filter(
    (user) => user.industry === selectedIndustry,
  );
  const targetUser = users.find((user) => user.id === targetUserId) ?? null;

  const handleConfirm = (nextStatus: UserStatus) => {
    if (!targetUserId) return;
    setUsers((prev) => updateUserStatus(prev, targetUserId, nextStatus));
    setTargetUserId(null);
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6 sm:p-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-900">スタッフ一覧</h1>
          <IndustryTabs
            selected={selectedIndustry}
            onSelect={setSelectedIndustry}
          />
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleUsers.map((user) => (
            <li key={user.id}>
              <UserCard user={user} onClick={() => setTargetUserId(user.id)} />
            </li>
          ))}
        </ul>
      </div>
      {targetUser && (
        <StatusEditModal
          user={targetUser}
          onConfirm={handleConfirm}
          onClose={() => setTargetUserId(null)}
        />
      )}
    </main>
  );
}
