import Link from 'next/link';
import PageHero from '@/components/PageHero';

export default function NotFound() {
  return (
    <PageHero crumb="Page not found" title={<>This page <span className="text-red">took a different flight</span></>} text="The page you are looking for doesn't exist or has moved.">
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-red">Go to Home</Link>
        <Link href="/contact" className="btn btn-outline text-white">Contact Us</Link>
      </div>
    </PageHero>
  );
}
