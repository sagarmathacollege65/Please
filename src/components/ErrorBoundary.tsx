import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected display error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith('saffron-hearth-')) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => window.localStorage.removeItem(key));
    } catch {
      // Ignore storage access restrictions
    }
    window.location.reload();
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className="min-h-screen flex items-center justify-center bg-[#FAF8F5] dark:bg-[#12100E] px-6 py-12 text-[#1C1917] dark:text-[#FAF8F5]">
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#1C1917] border border-[#1E293B]/10 dark:border-white/12 shadow-xl p-8 text-center space-y-5">
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#EA580C]/12 text-[#EA580C] flex items-center justify-center font-bold text-xl">
            !
          </div>
          <div className="space-y-2">
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">
              Something went wrong loading the page
            </h1>
            <p className="text-sm text-[#64748B] dark:text-[#A8A29E] leading-relaxed">
              We caught a display error before it left a blank screen. Reloading usually fixes
              this right away.
            </p>
            {this.state.errorMessage ? (
              <p className="text-xs text-[#78716C] dark:text-[#A8A29E] bg-[#FAF8F5] dark:bg-[#12100E] rounded-xl px-3 py-2 break-words">
                {this.state.errorMessage}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={this.handleReload}
              className="rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white font-semibold px-6 py-2.5 text-sm transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              className="rounded-full border border-[#1E293B]/15 dark:border-white/20 hover:border-[#EA580C] text-[#1C1917] dark:text-[#FAF8F5] font-semibold px-5 py-2.5 text-sm transition-colors cursor-pointer"
            >
              Reset Cache &amp; Reload
            </button>
          </div>
        </div>
      </main>
    );
  }
}
