import { disclaimer } from '@/lib/content';
import Icon from './Icon';

export default function Disclaimer({ className = '' }: { className?: string }) {
  return (
    <aside className={`flex gap-4 rounded-2xl border border-line bg-mist p-5 text-sm text-muted ${className}`} aria-label="Important information">
      <Icon name="shield" className="h-6 w-6 shrink-0 text-navy" />
      <p><strong className="text-navy">Important: </strong>{disclaimer}</p>
    </aside>
  );
}
