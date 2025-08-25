import React from 'react' 
import './Footer.css'
import { CiLocationOn } from "react-icons/ci";
import { CiMail } from "react-icons/ci";
import { BsTelephone } from "react-icons/bs";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <div>
        <div className="bgcolorfooter">

            <div className="flexfooter">
                <div className="side1">
                    <h4>Contact Us</h4>
                    <div className="flexih5">
                        <CiLocationOn className='iconfoot1' />
                        <h6>21 Km Ferozpur Road Lahore <br /> Pakistan.</h6>
                    </div>
                    <div className="flexih5">
                        <CiMail className='iconfoot1' />
                        <h6>nishatonline@nishatmills.com</h6>
                    </div>
                    <div className="flexih5">
                        <BsTelephone className='iconfoot1' />
                        <h6>+92 42 111 647 428</h6>
                    </div>
                </div>
                <div className="side2">
                    <h4>Information</h4>
                    <div className="u">
                        <ul className='footerul'>
                            <li>Blogs</li>
                            <li>About Us</li>
                            <li>Catalogues</li>
                            <li>Privacy Policy</li>
                            <li>Terms & Conditions</li>
                        </ul>
                    </div>
                </div>
                <div className="side3">
                    <h4>Customer Services</h4>
                     <div className="u">
                        <ul className='footerul'>
                            <li>FAQs</li>
                            <li>Order Tracking</li>
                            <li>Store Locator</li>
                            <li>Contact Us</li>
                            <li>Return & Exchange Policy</li>
                        </ul>
                    </div>
                </div>
                <div className="side4">
                    <h4>Newsletter Signup</h4>
                    <p>Subscribe to our newsletter and get latest updates.</p>
                    <div className="inputbt">
                        <input type="text" name="" id="" placeholder='Your email address' />
                        <button>Subscribe</button>
                    </div>
                    <div className="media-icons2">
                        <FaFacebookF className="fb2"></FaFacebookF>
                        <FaInstagram className="insta2"></FaInstagram>
                        <FaYoutube className="yt2"></FaYoutube>

                    </div>
                </div>
            </div>

        </div>

    </div>
  )
}
