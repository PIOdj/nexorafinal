// Local user and admin credentials stored directly in a JS file (no external database).

export const DEFAULT_ACCOUNTS = [
  {
    id: 'usr_customer_01',
    name: 'Alex Rivera',
    email: 'user@nexora.com',
    password: 'user1234',
    role: 'user',
  },
  {
    id: 'usr_admin_01',
    name: 'NEXORA Admin',
    email: 'admin@nexora.com',
    password: 'admin1234',
    role: 'admin',
  },
];

export const DEMO_USER_CREDENTIALS = {
  email: DEFAULT_ACCOUNTS[0].email,
  password: DEFAULT_ACCOUNTS[0].password,
};

export const DEMO_ADMIN_CREDENTIALS = {
  email: DEFAULT_ACCOUNTS[1].email,
  password: DEFAULT_ACCOUNTS[1].password,
};

const ACCOUNTS_STORAGE_KEY = 'nexora_accounts_v1';

export function loadAccounts() {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to DEFAULT_ACCOUNTS
  }
  return [...DEFAULT_ACCOUNTS];
}

export function saveAccounts(accounts) {
  try {
    window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage errors
  }
}

export function authenticateAccount(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const accounts = loadAccounts();
  const found = accounts.find(
    (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
  );
  if (!found) {
    return { ok: false, error: 'Invalid email or password.' };
  }
  return {
    ok: true,
    user: {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role,
    },
  };
}

export function registerAccount({ name, email, password }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const trimmedName = String(name || '').trim();
  if (!trimmedName || !normalizedEmail || !password) {
    return { ok: false, error: 'All fields are required.' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }

  const accounts = loadAccounts();
  if (accounts.some((acc) => acc.email.toLowerCase() === normalizedEmail)) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  const newAccount = {
    id: `usr_${Date.now()}`,
    name: trimmedName,
    email: normalizedEmail,
    password,
    role: 'user',
  };

  const nextAccounts = [...accounts, newAccount];
  saveAccounts(nextAccounts);

  return {
    ok: true,
    user: {
      id: newAccount.id,
      name: newAccount.name,
      email: newAccount.email,
      role: newAccount.role,
    },
  };
}

export function resetAccountPassword({ email, newPassword }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!normalizedEmail || !newPassword) {
    return { ok: false, error: 'Email and new password are required.' };
  }
  if (newPassword.length < 6) {
    return { ok: false, error: 'New password must be at least 6 characters.' };
  }

  const accounts = loadAccounts();
  const targetIndex = accounts.findIndex(
    (acc) => acc.email.toLowerCase() === normalizedEmail
  );
  if (targetIndex === -1) {
    return { ok: false, error: 'No account found with that email address.' };
  }

  const nextAccounts = accounts.map((acc, idx) =>
    idx === targetIndex ? { ...acc, password: newPassword } : acc
  );
  saveAccounts(nextAccounts);

  return { ok: true };
}
