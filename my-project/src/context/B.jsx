import React, { Component } from 'react'
import { Navigate } from 'react-router-dom';
import HOC from '../HOC';

 class B extends Component {
  constructor(props) {
    super(props)
    this.state = {
      active: false,
    }
  }

  render() {
    let { active } = this.state;
    return (
      <div>
        <h2>THis is About Component</h2>
        <button onClick={() => {
          this.setState({ active: true })
        }}>go to contact</button>
        {/* Navigate is used to redirect from one comp to another */}
        {active && <Navigate to={"/contact"} />}
      </div>
    )
  }
}
export default HOC(B)