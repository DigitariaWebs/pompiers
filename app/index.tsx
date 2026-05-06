import { Redirect } from 'expo-router';

/**
 * Entry point — redirects to the auth/onboarding splash (Screen 01).
 * The /storybook route exposes the primitives + pompiers showcases.
 */
export default function Entry() {
  return <Redirect href="/splash" />;
}
