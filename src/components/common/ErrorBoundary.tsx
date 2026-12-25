import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an error:', error, info);
    }
  }

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div
            role="alert"
            className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 text-center"
          >
            <h2 className="font-display text-xl font-semibold text-text-primary">
              Something went wrong
            </h2>
            <p className="max-w-md text-sm text-text-secondary">
              An unexpected rendering error occurred. Please refresh the page to continue.
            </p>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
