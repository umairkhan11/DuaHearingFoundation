import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    if (this.props.onError) this.props.onError(error, info);
    // Keep a copy in state for on-screen display
    this.setState({ info });
    // Still log to console for full stack
    console.error("[Boundary caught]", error, info);
  }

  render() {
    if (this.state.hasError) {
      const name = this.props.name || "Unknown";
      return (
        <div style={{
          border: "1px solid #b91c1c",
          background: "#FEF2F2",
          color: "#7F1D1D",
          padding: 12,
          borderRadius: 8,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
          marginBottom: 12
        }}>
          <strong>❌ {name} failed to render</strong>
          {"\n\n"}
          {String(this.state.error)}
          {this.state.info?.componentStack ? (
            <>
              {"\n\n"}Component stack:{this.state.info.componentStack}
            </>
          ) : null}
        </div>
      );
    }
    return this.props.children;
  }
}