import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { RoyalOrnament } from '../components/ui/RoyalOrnament';
import { Section } from '../components/ui/Section';

export function NotFoundPage() {
  return (
    <Section variant="primary" bordered={false}>
      <Container className="text-center max-w-xl py-10 space-y-6">
        <Badge>404 • Page Not Found</Badge>
        <h1 className="theme-display text-4xl sm:text-5xl">
          This Residence Could <span className="italic theme-accent-text">Not Be Found</span>
        </h1>
        <RoyalOrnament variant="editorial" />
        <p className="text-sm sm:text-base theme-text-muted font-light leading-relaxed">
          The page you are looking for does not exist or may have moved. Return to our
          Jaipur editorial showcase or explore our sold portfolio.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Button to="/" className="px-7 py-3.5">
            Back to Home
          </Button>
          <Button to="/projects" variant="outline" className="px-7 py-3.5">
            Explore Projects
          </Button>
        </div>
      </Container>
    </Section>
  );
}
