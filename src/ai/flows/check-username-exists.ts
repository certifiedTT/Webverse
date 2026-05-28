'use server';
/**
 * @fileOverview A flow to check if a username already exists.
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

const CheckUsernameExistsInputSchema = z.object({
  username: z.string().describe('The username to check.'),
});
export type CheckUsernameExistsInput = z.infer<
  typeof CheckUsernameExistsInputSchema
>;

const CheckUsernameExistsOutputSchema = z.object({
  exists: z.boolean().describe('Whether the username already exists.'),
});
export type CheckUsernameExistsOutput = z.infer<
  typeof CheckUsernameExistsOutputSchema
>;

export async function checkUsernameExists(
  input: CheckUsernameExistsInput
): Promise<CheckUsernameExistsOutput> {
  return checkUsernameExistsFlow(input);
}

const checkUsernameExistsFlow = ai.defineFlow(
  {
    name: 'checkUsernameExistsFlow',
    inputSchema: CheckUsernameExistsInputSchema,
    outputSchema: CheckUsernameExistsOutputSchema,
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

      return { exists: !querySnapshot.empty };
    } catch (error) {
      console.error('Error checking username existence:', error);
      return { exists: false };
    }
  }
);