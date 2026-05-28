'use server';
/**
 * @fileOverview A flow to retrieve a user's email address by their username.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import {
  collection,
  query,
  where,
  getDocs,
  limit,
} from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

const GetEmailForUsernameInputSchema = z.object({
  username: z.string().describe('The username of the user to find.'),
});
export type GetEmailForUsernameInput = z.infer<
  typeof GetEmailForUsernameInputSchema
>;

const GetEmailForUsernameOutputSchema = z.object({
  email: z.string().email().nullable().describe('The email of the user, or null if not found.'),
});
export type GetEmailForUsernameOutput = z.infer<
  typeof GetEmailForUsernameOutputSchema
>;

export async function getEmailForUsername(
  input: GetEmailForUsernameInput
): Promise<GetEmailForUsernameOutput> {
  return getEmailForUsernameFlow(input);
}

const getEmailForUsernameFlow = ai.defineFlow(
  {
    name: 'getEmailForUsernameFlow',
    inputSchema: GetEmailForUsernameInputSchema,
    outputSchema: GetEmailForUsernameOutputSchema,
  },
  async ({ username }) => {
    try {
      const { firestore: db } = initializeFirebase();
      const profilesRef = collection(db, 'user_profiles');
      const q = query(
        profilesRef,
        where('username', '==', username),
        limit(1)
      );

      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return { email: null };
      }

      const userProfile = querySnapshot.docs[0].data();
      return { email: userProfile.email || null };
    } catch (error) {
      console.error('Error fetching email for username:', error);
      return { email: null };
    }
  }
);