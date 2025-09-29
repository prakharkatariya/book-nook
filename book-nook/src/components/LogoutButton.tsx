'use client';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();
  const onClick = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };
  return (
    <button onClick={onClick} className="rounded bg-gray-200 px-3 py-1 text-sm">
      Logout
    </button>
  );
}