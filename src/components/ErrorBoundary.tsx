import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center px-6 py-16">
          <div className="max-w-md w-full bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-8 text-center space-y-4">
            <h1 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              A apărut o eroare neașteptată
            </h1>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Te rugăm să reîncarci pagina. Dacă problema persistă, ne poți
              contacta la cchalmagiu@yahoo.com.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors cursor-pointer"
            >
              Reîncarcă pagina
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
