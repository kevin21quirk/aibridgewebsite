import { Component } from 'react'

/*
 * Containment for decorative/interactive components. A crashing canvas, WebGL or media
 * component must never take the page down with it: without a boundary, a single throw
 * unmounts the entire React tree and visitors see a blank page.
 *
 * - default usage renders nothing (decorative elements simply vanish)
 * - app-level usage passes a fallback so even a total failure still shows contact details
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(err) {
    console.error('ErrorBoundary caught:', err)
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null
    return this.props.children
  }
}
