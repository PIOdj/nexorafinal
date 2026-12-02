export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface StoredAccount extends AuthUser {
  password: string;
}

export declare const DEFAULT_ACCOUNTS: StoredAccount[];

export declare const DEMO_USER_CREDENTIALS: {
  email: string;
  password: string;
};

export declare const DEMO_ADMIN_CREDENTIALS: {
  email: string;
  password: string;
};

export declare function loadAccounts(): StoredAccount[];
export declare function saveAccounts(accounts: StoredAccount[]): void;
export declare function authenticateAccount(
  email: string,
  password: string
): { ok: true; user: AuthUser } | { ok: false; error: string };

export declare function registerAccount(input: {
  name: string;
  email: string;
  password: string;
}): { ok: true; user: AuthUser } | { ok: false; error: string };

export declare function resetAccountPassword(input: {
  email: string;
  newPassword: string;
}): { ok: true } | { ok: false; error: string };
