import { useRouteError } from '@remix-run/react';
import { Error } from '~/layouts/error';

export async function clientLoader() {
  throw new Response(null, { status: 404, statusText: 'Not found' });
}

clientLoader.hydrate = true;

export const meta = () => {
  return [
    { title: '404 | Page not found | EMBEDIXE' },
    {
      name: 'description',
      content:
        'Page not found. Explore EMBEDIXE for web development, mobile apps, SEO, hosting, payments, and automation.',
    },
    { name: 'robots', content: 'noindex, follow' },
  ];
};

export function ErrorBoundary() {
  const error = useRouteError();

  return <Error error={error} />;
}
