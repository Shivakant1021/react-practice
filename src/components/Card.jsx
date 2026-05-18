import React from 'react'
import '../css/card.css'

const Card = (props) => {
  return (
    <div className='card-main'>
        <h1>{props.title}</h1>
        <h3>{props.id}</h3>
        <p>{props.description}</p>
        <button>Click Me</button>
    </div>
  )
}

export default Card