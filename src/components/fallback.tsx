"use client";

import { Component, type ReactNode } from "react";

/** Some browsers can't draw 3D. Shows `instead` rather than letting that take the whole page down. */
export class Fallback extends Component<{ children: ReactNode; instead?: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.instead : this.props.children;
  }
}
