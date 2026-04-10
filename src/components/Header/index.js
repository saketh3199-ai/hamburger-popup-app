import {GiHamburgerMenu} from 'react-icons/gi'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import './index.css'
import {IoMdClose} from 'react-icons/io'
import {AiFillHome} from 'react-icons/ai'
import {BsInfoCircleFill} from 'react-icons/bs'
import { Link } from 'react-router-dom'
import {withRouter} from "react-router-dom"

const Header = (props)=>
{
    
    const headerElement = 
     <div className="common-container">
      
      <div className="image-logo-container">
        <img src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png" alt="website logo" className="website-logo" />
      </div>

      <div className="hamburger-container">
        <div className="popup-container">
          <Popup 
          modal 
          contentStyle={{padding: 0, margin: 0, width: '100vw', height: '100vh', border: 'none'}} 
          trigger={<button type="button" className="hamburger-button"><GiHamburgerMenu size={28} /></button>}
          >
                    {close => (
                    <div className="popup-content-container">
  
                            <button type="button" onClick={() => close()} className="close-button">
                                <IoMdClose size={28} />
                            </button>

                            <div className="home-about-container">
                                 
                                 <Link to="/">
                                    <div className="home-container" >
                                        <AiFillHome size={22} />
                                        <p>Home</p>
                                    </div>
                                
                                 </Link>
                                    

                                <Link to="/about"> 
                                    <div className="about-container"  >
                                            <BsInfoCircleFill size={22} />
                                            <p>About</p>
                                        </div>
                                </Link>
                                        
                                
                                
                                

                            </div>

                    </div>
                    )}
          </Popup>
        </div>
      </div>

    </div>
    return headerElement
}


export default Header