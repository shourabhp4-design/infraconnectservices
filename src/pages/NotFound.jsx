import Button from '../components/ui/Button.jsx';
import SEO from '../components/ui/SEO.jsx';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found - Infraconnect"
        description="The page you are looking for could not be found. Return to Infraconnect home."
      />
      <section className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.24em] text-saffron">404</p>
          <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">This report page is missing.</h1>
          <p className="mx-auto mt-4 max-w-xl leading-8 text-zinc-400">
            The link may be incorrect or the page may have moved. Head back to the main dashboard.
          </p>
          <Button to="/" className="mt-8">
            Back to Home
          </Button>
        </div>
      </section>
    </>
  );
}
