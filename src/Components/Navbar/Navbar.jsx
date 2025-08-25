import React, { useState } from 'react'
import './Navbar.css'
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import logo from '../Images/logo.avif'
import { IoIosSearch } from "react-icons/io";
import { GoPerson } from "react-icons/go";
import { CiHeart, CiDeliveryTruck, CiShoppingCart } from "react-icons/ci";
import { Tooltip } from 'react-tooltip'
import { FiMenu } from "react-icons/fi"; // Menu icon
import 'react-tooltip/dist/react-tooltip.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <div className="navbarup">
        {/* Left icons */}
        <div className="lefticons">
          <FaFacebookF className="fb" data-tooltip-id="fb-tip" data-tooltip-content="Follow on Facebook"/>
          <Tooltip id="fb-tip" place="top" />
          <FaInstagram className="insta" data-tooltip-id="insta-tip" data-tooltip-content="Follow on Instagram"/>
          <Tooltip id="insta-tip" place="top" />
          <FaYoutube className="yt" data-tooltip-id="yt-tip" data-tooltip-content="Subscribe on YouTube"/>
          <Tooltip id="yt-tip" place="top" />
        </div>

        {/* Logo */}
        <div className="centerlogo"> 
          <img src={logo} alt="Logo" /> 
        </div>

        {/* Right icons */}
        <div className="righticons">
          <IoIosSearch className='search'/>
          <GoPerson className='person'/>
          <CiHeart className='heart'/>
          <CiDeliveryTruck className='truck'/>
          <CiShoppingCart className='cart'/>
          <FiMenu 
            className="menuicon" 
            onClick={() => setMenuOpen(!menuOpen)} 
          />
        </div>
      </div>

      <div className="linenavbar"></div>

      {/* Menu */}
      <div className={`menubar ${menuOpen ? "open" : ""}`}>
        <ul className='menunav'>
          <li>NEW IN</li>
          <li>WOMEN</li>
          <li>LUXURY</li>
          <li>MEN</li>
          <li>ACCESSORIES</li>
        </ul>
      </div>
    </div>
  )
}
