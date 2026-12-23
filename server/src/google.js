// Verifies "Sign in with Google" tokens. Off unless GOOGLE_CLIENT_ID is set.
import { OAuth2Client } from 'google-auth-library';

export function defaultGoogle() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return null;
  const client = new OAuth2Client(clientId);
  return {
    clientId,
    // Throws unless Google signed the token for this app and it has not expired.
    verify: async (idToken) => (await client.verifyIdToken({ idToken, audience: clientId })).getPayload(),
  };
}
