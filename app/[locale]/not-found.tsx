import { Link } from '@/i18n/routing';
import { Container } from '@/components/ui/Container';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-32 text-center">
      <span className="eyebrow">404</span>
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tightest sm:text-6xl">
        Page not found.
      </h1>
      <p className="mt-4 text-fg-muted">
        The page you were looking for has moved or doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-accent px-6 text-sm font-medium text-bg-base hover:bg-accent-soft"
      >
        Back to home
      </Link>
    </Container>
  );
}
