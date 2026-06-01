import React from 'react'
import './Button.css'

const Button = ({ option, onClick }) => {
  return (
    <button onClick={onClick}>
      {option}
    </button>
  )
}

export default Button