'use server';
/**
 * @fileOverview A flow to retrieve a user's profile by their username.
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
import type { UserProfile } from '@/lib/definitions';
import { initializeFirebase } from '@/firebase';

const GetUserProfileByUsernameInputSchema = z.object({
  username: z.string().describe('The username of the user to find.'),
});
export type GetUserProfileByUsernameInput = z.infer<
  typeof GetUserProfileByUsernameInputSchema
>;

const GetUserProfileByUsernameOutputSchema = z.custom<UserProfile>().nullable();
export type GetUserProfileByUsernameOutput = z.infer<
  typeof GetUserProfileByUsernameOutputSchema
>;

export async function getUserProfileByUsername(
  input: GetUserProfileByUsernameInput
): Promise<GetUserProfileByUsernameOutput> {
  return getUserProfileByUsernameFlow(input);
}

const getUserProfileByUsernameFlow = ai.defineFlow(
  {
    name: 'getUserProfileByUsernameFlow',
    inputSchema: GetUserProfileByUsernameInputSchema,
    outputSchema: GetUserProfileByUsernameOutputSchema,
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
        return null;
      }

      const userProfile = querySnapshot.docs[0].data() as UserProfile;
      userProfile.id = querySnapshot.docs[0].id;
      return userProfile;
    } catch (error) {
      console.error('Error fetching profile for username:', error);
      return null;
    }
  }
);