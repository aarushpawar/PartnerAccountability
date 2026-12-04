"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Account {
  userId: number;
  username: string;
  email: string;
}

interface AccountSwitcherProps {
  currentUser: {
    id: number;
    username: string;
    email: string;
  };
  accounts: Account[];
}

export default function AccountSwitcher({ currentUser, accounts }: AccountSwitcherProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [switching, setSwitching] = useState(false);

  const handleSwitch = async (userId: number) => {
    if (userId === currentUser.id) {
      setIsOpen(false);
      return;
    }

    setSwitching(true);

    try {
      const response = await fetch('/api/auth/switch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });

      if (response.ok) {
        router.push('/dashboard');
        router.refresh();
        setIsOpen(false);
      } else {
        alert('Failed to switch account');
      }
    } catch (error) {
      console.error('Switch error:', error);
      alert('An error occurred');
    } finally {
      setSwitching(false);
    }
  };

  const handleRemoveAccount = async (userId: number, e: React.MouseEvent) => {
    e.stopPropagation();

    const account = accounts.find(a => a.userId === userId);
    if (!account) return;

    const confirmed = confirm(`Remove ${account.username} from this device?`);
    if (!confirmed) return;

    try {
      const response = await fetch('/api/auth/remove-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });

      if (response.ok) {
        router.refresh();
      } else {
        alert('Failed to remove account');
      }
    } catch (error) {
      console.error('Remove error:', error);
      alert('An error occurred');
    }
  };

  const handleAddAccount = () => {
    // Store a flag so login page knows to add account instead of replacing
    localStorage.setItem('add_account_mode', 'true');
    router.push('/auth/login');
  };

  return (
    <div className="relative">
      {/* Current User Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-800/50 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold text-sm">
          {currentUser.username.charAt(0).toUpperCase()}
        </div>
        <div className="text-left hidden sm:block">
          <div className="text-sm font-medium text-neutral-200">{currentUser.username}</div>
          <div className="text-xs text-neutral-500">{currentUser.email}</div>
        </div>
        <svg
          className={`w-4 h-4 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu */}
          <div className="absolute right-0 mt-2 w-72 bg-neutral-900 border border-neutral-800 rounded-lg shadow-xl z-50 overflow-hidden">
            <div className="p-2 border-b border-neutral-800 bg-neutral-900/50">
              <p className="text-xs text-neutral-500 px-2 py-1">Switch Account</p>
            </div>

            {/* Account List */}
            <div className="max-h-64 overflow-y-auto">
              {accounts.map((account) => (
                <div
                  key={account.userId}
                  className={`w-full flex items-center gap-3 p-3 hover:bg-neutral-800/50 transition-colors ${
                    account.userId === currentUser.id ? 'bg-primary-500/10' : ''
                  }`}
                >
                  <button
                    onClick={() => handleSwitch(account.userId)}
                    disabled={switching}
                    className="flex flex-1 items-center gap-3 text-left"
                  >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-semibold">
                    {account.username.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium text-neutral-200 flex items-center gap-2">
                      {account.username}
                      {account.userId === currentUser.id && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-primary-500/20 text-primary-400 border border-primary-500/30">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-neutral-500">{account.email}</div>
                  </div>
                  </button>
                  {account.userId !== currentUser.id && (
                    <button
                      onClick={(e) => handleRemoveAccount(account.userId, e)}
                      className="p-1 hover:bg-red-500/10 rounded transition-colors"
                      title="Remove account"
                    >
                      <svg className="w-4 h-4 text-neutral-600 hover:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Add Account Button */}
            <div className="p-2 border-t border-neutral-800">
              <button
                onClick={handleAddAccount}
                className="w-full flex items-center gap-3 p-3 hover:bg-neutral-800/50 rounded-lg transition-colors text-primary-400"
              >
                <div className="w-10 h-10 rounded-full border-2 border-dashed border-primary-500/50 flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="text-sm font-medium">Add Account</span>
              </button>
            </div>

            {/* Logout All */}
            <div className="p-2 border-t border-neutral-800">
              <form action="/api/auth/logout" method="POST" className="w-full">
                <button
                  type="submit"
                  className="w-full text-left p-3 hover:bg-red-500/10 rounded-lg transition-colors text-red-400 text-sm"
                >
                  Logout All Accounts
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
