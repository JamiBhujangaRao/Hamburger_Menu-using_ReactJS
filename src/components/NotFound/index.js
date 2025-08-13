import {Component} from 'react'

import './index.css'

class About extends Component {
  render() {
    return (
      <div className="not-found-container">
        <img
          className="not-found-image"
          alt="not found"
          src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
        />
        <h1 className="">Lost Your Way?</h1>
        <p className="description">
          Sorry, we cannot find that page. You will find lots to explore on the
          home page
        </p>
      </div>
    )
  }
}

export default About
