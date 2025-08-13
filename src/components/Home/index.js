import {Component} from 'react'
import Header from '../Header'
import './index.css'

class Home extends Component {
  render() {
    return (
      <div className="app-container">
        <Header />

        <div className="section-container">
          <img
            className="section-logo"
            alt="home"
            src="https://assets.ccbp.in/frontend/react-js/home-lg-img.png"
          />
        </div>
      </div>
    )
  }
}

export default Home
