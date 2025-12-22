import { Component } from 'react'

// No props for now, so we type props as an empty object {}
// The component's state has a single numeric field: 'count'
type CounterProps = Record<string, never>
type CounterState = {
  count: number
}

// Class component with explicit types for props and state
class Counter extends Component<CounterProps, CounterState> {
  // Initialize strongly-typed state
  state: CounterState = {
    count: 0,
  }

  // Use an arrow method to keep 'this' bound correctly without manual binding
  // The return type is void because setState doesn't return a useful value
  increment = (): void => {
    this.setState((prev) => ({ count: prev.count + 1 }))
  }

  // Standard render method that displays current count and a button
  render() {
    return (
      <div className="counter">
        <p className="count">Count: {this.state.count}</p>
        <button className="button" onClick={this.increment}>Increment</button>
      </div>
    )
  }
}

export default Counter
