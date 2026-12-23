// "Continue with Google" through Firebase Authentication.
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// Aurevia's Firebase web settings. These are public values that every browser receives, not secrets.
// Running your own copy? Set the FIREBASE_* variables to use your own Firebase project.
const AUREVIA = {
  apiKey: 'AIzaSyClgI6LSdfW_CKjZfNUEqtMVJzy6MYfGy8',
  authDomain: 'aurevia-d40dc.firebaseapp.com',
  projectId: 'aurevia-d40dc',
  appId: '1:179481899857:web:af03b4d1948912fc415970',
};

export function defaultGoogle() {
  const env = process.env;
  const own = env.FIREBASE_API_KEY && env.FIREBASE_PROJECT_ID;
  const { apiKey, projectId, appId, authDomain } = own
    ? { apiKey: env.FIREBASE_API_KEY, projectId: env.FIREBASE_PROJECT_ID, appId: env.FIREBASE_APP_ID, authDomain: env.FIREBASE_AUTH_DOMAIN || `${env.FIREBASE_PROJECT_ID}.firebaseapp.com` }
    : AUREVIA;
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
