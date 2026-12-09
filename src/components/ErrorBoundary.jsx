import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error) { console.error(error) }
  render() {
    if (this.state.failed) {
      return (
        <div className="error-screen" role="alert">
          <h1>Something went wrong</h1>
          <p>Please refresh the page. If it keeps happening, reach out via GitHub or LinkedIn.</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>Reload page</button>
        </div>
      )
    }
    return this.props.children
  }
}
