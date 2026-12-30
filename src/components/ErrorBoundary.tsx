import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let display = error.message || 'An unexpected error occurred.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; path?: string };
      if (parsed && parsed.error) {
        display = parsed.path ? `${parsed.error} (${parsed.path})` : parsed.error;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: display };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0B0D] px-5 py-16 text-[#F5F0E8]">
          <div className="w-full max-w-[480px] rounded-xl border border-[#26262B] bg-[#111114] p-8 space-y-5 text-center">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
              NEXORA
            </p>
            <h1 className="font-editorial text-3xl font-medium">
              Something went wrong
            </h1>
            <p className="text-xs leading-relaxed text-[#B8B1A6] break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#C8A97E] px-6 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
