import React from 'react'
import './Card.css'
import card1img from '../Images/card1.avif'
import card2img from '../Images/card2.jpg'
import card3img from '../Images/card3.jpg'
import card4img from '../Images/card4.webp'

export default function Card() {
  return (
    <div>
      <div className="flexcard">
        
        <div className="category-item1">
          <img src={card1img} alt="" />
          <h3>FOOTWEAR</h3>
        </div>

        <div className="category-item1">
          <img src={card2img} alt="" />
          <h3>BAGS</h3>
        </div>

        <div className="category-item1">
          <img src={card3img} alt="" />
          <h3>WRAPS</h3>
        </div>

        <div className="category-item1">
          <img src={card4img} alt="" />
          <h3>HUES</h3>
        </div>

      </div>
    </div>
  )
}
