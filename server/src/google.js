// "Continue with Google" through Firebase Authentication. Off unless the FIREBASE_* settings exist.
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

export function defaultGoogle() {
  const { FIREBASE_API_KEY: apiKey, FIREBASE_PROJECT_ID: projectId, FIREBASE_APP_ID: appId } = process.env;
  if (!apiKey || !projectId) return null;
  const authDomain = process.env.FIREBASE_AUTH_DOMAIN || `${projectId}.firebaseapp.com`;
  // Checking ID tokens needs only the project ID, not a service account key.
  const app = getApps()[0] || initializeApp({ projectId });
  return {
    config: { apiKey, authDomain, projectId, appId },
    // Throws unless Firebase signed the token for this project and it has not expired.
    verify: async (idToken) => {
      const t = await getAuth(app).verifyIdToken(idToken);
      // Only Google sign-ins count, even if other Firebase providers are switched on later.
      if (t.firebase?.sign_in_provider !== 'google.com') throw new Error('Not a Google sign-in');
      return { sub: t.firebase.identities?.['google.com']?.[0], email: t.email, email_verified: t.email_verified };
    },
  };
}
