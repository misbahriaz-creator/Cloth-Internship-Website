import React from 'react'
import './Imagesdiv.css'
import left1 from '../Images/left1.webp'
import left2 from '../Images/left2.avif'
import left3 from '../Images/left3.avif'
import right1 from '../Images/right1.avif'
import right2 from '../Images/right2.jpg'
import right3 from '../Images/right3.webp'
export default function Imagesdiv() {
  return (
    <div>
        <div className="maindiv">

            <h1>SHOP BY CATEGORY</h1>
            <div className="flexdiv">
                <div className="leftdiv">
  <div className="up">
    <div className="category-item">
      <img src={left1} alt="" />
      <h3>UNSTITCHED</h3>
    </div>
  </div>
  <div className="down">
    <div className="category-item">
      <img src={left2} alt="" />
      <h3>MEN</h3>
    </div>
    <div className="category-item">
      <img src={left3} alt="" />
      <h3>FREEDOM TO BUY</h3>
    </div>
  </div>
</div>

<div className="rightdiv">
  <div className="up">
    <div className="category-item">
      <img src={right1} alt="" />
      <h3>LUXURY</h3>
    </div>
    <div className="category-item">
      <img src={right2} alt="" />
      <h3>READY TO STITCH</h3>
    </div>
  </div>
  <div className="down">
    <div className="category-item">
      <img src={right3} alt="" />
      <h3>PRET</h3>
    </div>
  </div>
</div>

            </div>
        </div>


    </div>
  )
}
