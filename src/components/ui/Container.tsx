import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Container({ className, children, ...props }: ContainerProps) {
  return (
    <div className={cn('container-enterprise', className)} {...props}>
      {children}
    </div>
  );
}
