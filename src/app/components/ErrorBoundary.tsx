import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * Catches render-time crashes so a single broken screen doesn't white-screen the
 * whole app. Shows a friendly, on-brand fallback with a reload action.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook for a real error reporter (Sentry, etc.) later.
    console.error('Unhandled UI error:', error, info.componentStack);
  }

  private handleReload = () => {
    this.setState({ hasError: false, error: undefined });
    if (typeof window !== 'undefined') window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex flex-col items-center justify-center h-screen max-w-md mx-auto bg-white px-8 text-center">
        <div className="w-16 h-16 rounded-full bg-[#6B9D96]/10 flex items-center justify-center mb-5">
          <svg viewBox="0 0 100 100" className="w-9 h-9" fill="none">
            <circle cx="35" cy="50" r="20" stroke="#6B9D96" strokeWidth="5" />
            <circle cx="65" cy="50" r="20" stroke="#7FCCC1" strokeWidth="5" />
          </svg>
        </div>
        <h2 className="text-lg font-medium text-[#1a1a1a] mb-2">
          Something went wrong
        </h2>
        <p className="text-sm text-[#717182] mb-6 max-w-xs">
          The app hit an unexpected error. Reloading usually fixes it.
        </p>
        <button
          onClick={this.handleReload}
          className="px-6 py-3 rounded-full bg-[#6B9D96] text-white font-medium hover:bg-[#7FCCC1] transition-colors"
        >
          Reload Mesh
        </button>
      </div>
    );
  }
}
