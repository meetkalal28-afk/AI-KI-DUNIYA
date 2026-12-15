import { useState, Component } from 'react';
import { Link } from 'react-router-dom';
import { X, AlertTriangle } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  static getDerivedStateFromProps(props, state) {
    // If we have an error, keep showing the error UI
    if (state.hasError) {
      return state;
    }
    return props;
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-obsidian-950 flex flex-col items-center justify-center py-20 text-center">
          <div className="glass-panel p-8 rounded-3xl max-w-md border border-red-500/20 bg-red-500/5">
            <AlertTriangle className="w-16 h-16 text-red-400/20 mb-4" />
            <h2 className="text-white font-bold text-xl mb-2">Something went wrong</h2>
            <p className="text-white/50 text-sm mb-6">
              {this.state.error?.message || 'An unexpected error occurred while loading this page.'}
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              className="btn-primary mb-3"
            >
              Try Again
            </button>
            <Link to="/" className="text-xs text-purple-400 hover:text-purple-300">
              ← Back to Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;