import { cn } from '@/utils';

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'space-y-3',
        align === 'center' && 'mx-auto max-w-2xl text-center',
        className
      )}
    >
      {eyebrow && <p className="text-eyebrow">{eyebrow}</p>}
      <h2 id={id} className="heading-section">
        {title}
      </h2>
      {description && <p className="text-lead">{description}</p>}
    </div>
  );
}
