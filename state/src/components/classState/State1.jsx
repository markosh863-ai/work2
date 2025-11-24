import React, { Component } from 'react'

export class State1 extends Component {
  constructor() {
    super()
    this.state = {
      counter: 0
    }
  }

  plus = () => {
    this.setState({ counter: this.state.counter + 1 })
  }

  minus = () => {
    if (this.state.counter > 0) {        
      this.setState({ counter: this.state.counter - 1 })
    }
  }

  render() {
    return (
      <div>
        <h1>counter with class component: {this.state.counter}</h1>
        <button onClick={this.plus}> + </button>
        <button onClick={this.minus}> - </button>
      </div>
    )
  }
}

export default State1

// this.state = баштапкы абалы
// this.setState = озгорулгон абал