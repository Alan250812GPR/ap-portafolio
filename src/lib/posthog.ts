import posthog from 'posthog-js';

const token = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN;
const apiHost = import.meta.env.VITE_POSTHOG_HOST ?? 'https://us.i.posthog.com';

let initialized = false;

function isLocalHost(hostname: string) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

export function initPostHog() {
  if (typeof window === 'undefined') return posthog;
  if (!token) return posthog;
  if (isLocalHost(window.location.hostname)) return posthog;
  if (initialized) return posthog;

  posthog.init(token, {
    api_host: apiHost,
    defaults: '2026-08-30',
    capture_pageview: false,
    person_profiles: 'identified_only',
  });
  initialized = true;

  return posthog;
}

export { posthog };
