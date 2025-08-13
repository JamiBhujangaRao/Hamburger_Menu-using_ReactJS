import {Component} from 'react'
import {Popup} from 'reactjs-popup'
import {Link} from 'react-router-dom'
import {IoMdClose} from 'react-icons/io'
import {GiHamburgerMenu} from 'react-icons/gi'
import {AiFillHome} from 'react-icons/ai'
import {BsInfoCircleFill} from 'react-icons/bs'
import './index.css'

class Header extends Component {
  render() {
    return (
      <nav className="nav-bar">
        <Link to="/" className="link">
          <img
            className="website-logo"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png"
          />
        </Link>
        <div className="pop-up-container">
          <Popup
            modal
            trigger={
              <button
                className="btn"
                type="button"
                data-testid="hamburgerIconButton"
              >
                <GiHamburgerMenu className="icons" />
              </button>
            }
          >
            {close => (
              <div className="model-container">
                <button
                  className="close btn"
                  type="button"
                  data-testid="closeButton"
                  onClick={() => close()}
                >
                  <IoMdClose className="icons" />
                </button>
                <ul className="overLay-container">
                  <li className="list-item trigger-button">
                    <Link to="/" className="link " onClick={() => close()}>
                      <AiFillHome />
                      Home
                    </Link>
                  </li>

                  <li className="list-item trigger-button">
                    <Link to="/about" className="link" onClick={() => close()}>
                      <BsInfoCircleFill />
                      About
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </Popup>
        </div>
      </nav>
    )
  }
}

export default Header
