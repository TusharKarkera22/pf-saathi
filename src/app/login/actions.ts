'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export type AuthState = { error?: string; notice?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const next = String(formData.get('next') ?? '/dashboard');

  if (!EMAIL.test(email)) return { error: 'Enter a valid email address.' };
  if (!password) return { error: 'Enter your password.' };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    // Only report a credential problem when it genuinely is one. Collapsing
    // every failure into "wrong password" hides server-side faults and sends
    // people off retyping a password that was correct all along.
    if (error.code === 'invalid_credentials') {
      // Don't reveal whether the address exists — same message either way.
      return { error: 'That email and password combination did not work.' };
    }
    if (error.code === 'email_not_confirmed') {
      return { error: 'This address has not been confirmed yet. Check your email for the link.' };
    }
    return {
      error: `Sign-in is failing on our side, not yours (${error.code ?? error.status ?? 'unknown'}). Please try again shortly.`,
    };
  }

  revalidatePath('/', 'layout');
  redirect(next.startsWith('/') ? next : '/dashboard');
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const fullName = String(formData.get('fullName') ?? '').trim();

  if (!fullName) return { error: 'Enter your name.' };
  if (!EMAIL.test(email)) return { error: 'Enter a valid email address.' };
  if (password.length < 8) return { error: 'Choose a password of at least 8 characters.' };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, persona: 'new' } },
  });

  if (error) return { error: error.message };

  // With email confirmation switched on, signUp returns no session.
  if (!data.session) {
    return { notice: `Account created. Check ${email} for a confirmation link, then sign in.` };
  }

  revalidatePath('/', 'layout');
  redirect('/dashboard');
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/');
}
