'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  OAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  User,
  updateProfile as firebaseUpdateProfile,
} from 'firebase/auth';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** Initiate email/password sign-up (non-blocking). */
export async function initiateEmailSignUp(
  authInstance: Auth,
  email: string,
  password: string
) {
  return createUserWithEmailAndPassword(authInstance, email, password);
}

/** Initiate email/password sign-in (non-blocking). */
export async function initiateEmailSignIn(
  authInstance: Auth,
  email: string,
  password: string
) {
  return signInWithEmailAndPassword(authInstance, email, password);
}

/** Initiate Google sign-in (non-blocking). */
export function initiateGoogleSignIn(authInstance: Auth): void {
  const provider = new GoogleAuthProvider();
  signInWithPopup(authInstance, provider);
}

/** Initiate Apple sign-in (non-blocking). */
export function initiateAppleSignIn(authInstance: Auth): void {
  const provider = new OAuthProvider('apple.com');
  signInWithPopup(authInstance, provider);
}

/** Initiate email verification (non-blocking). */
export function initiateEmailVerification(user: User): void {
  sendEmailVerification(user);
}

/** Initiate password reset email (non-blocking). */
export function initiatePasswordResetEmail(
  authInstance: Auth,
  email: string
): void {
  sendPasswordResetEmail(authInstance, email);
}

/** Update user profile (non-blocking). */
export async function updateProfile(user: User, data: { displayName?: string; photoURL?: string }) {
  return firebaseUpdateProfile(user, data);
}
