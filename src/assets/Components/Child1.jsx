import React from 'react'
import './Child1.css'

const Child1 = (props) => {
  return (
    <div className='big'>
      <div className="container">
        <h1>{props.h}</h1>
        <img src= {props.img} alt="" />
        <p>{props.p}</p>
        
      </div>
    </div>
  )
}

export default Child1
