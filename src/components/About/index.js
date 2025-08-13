import {Component} from 'react'
import Header from '../Header'
import './index.css'

class About extends Component {
  render() {
    return (
      <>
        <Header />
        <div className="section-container">
          <img
            className="section-logo"
            alt="about"
            src="https://assets.ccbp.in/frontend/react-js/about-lg-img.png"
          />
        </div>
      </>
    )
  }
}

export default About
