import type { authClient } from '@/lib/auth/authClient';

export type Session = typeof authClient.$Infer.Session;
