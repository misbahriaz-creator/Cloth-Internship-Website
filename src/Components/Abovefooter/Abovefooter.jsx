import React from 'react'
import './Abovefooter.css'
import { MdOutlineTrackChanges } from "react-icons/md";
import { FaAppStore } from "react-icons/fa";
import { GrSupport } from "react-icons/gr";
import { GoCreditCard } from "react-icons/go";

export default function Abovefooter() {
  return (
    <div>
        <div className="maindivabove">
            <div className="above1">
                <div className="icondiv"><MdOutlineTrackChanges className='iabove'/></div>
                <div className="content">
                    <h4>Track Your Order</h4>
                    <h5>Click here for the quick update</h5>
                </div>
            </div>
            <div className="above1">
                <div className="icondiv"><FaAppStore className='iabove'/>
</div>
                <div className="content">
                    <h4>Store Locator</h4>
                    <h5>Click here to find your nearby <br /> store</h5>
                </div>
            </div>
            <div className="above1">
                <div className="icondiv"><GrSupport className='iabove' />
</div>
                <div className="content">
                    <h4>SUPPORT 24/7</h4>
                    <h5>Contact us 24 hours a day, 7<br /> days a week</h5>
                </div>
            </div>
            <div className="above1">
                <div className="icondiv"><GoCreditCard className='iabove'/>
</div>
                <div className="content">
                    <h4>Payment Methods</h4>
                    <h5>COD, Credit Card: Visa, Master<br /> Card</h5>
                </div>
            </div>
            

















        </div>

    </div>
  )
}
