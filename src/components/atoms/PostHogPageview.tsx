import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePostHog } from '@posthog/react';

const PostHogPageview: React.FC = () => {
  const location = useLocation();
  const posthog = usePostHog();

  useEffect(() => {
    posthog?.capture('$pageview', {
      $current_url: window.location.href,
      path: location.pathname + location.search,
    });
  }, [location.pathname, location.search, posthog]);

  return null;
};

export default PostHogPageview;
