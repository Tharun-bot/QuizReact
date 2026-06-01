import React from 'react'
import './Home.css'

const Home = ({ setStart }) => {
  return (
    <div className='home-container'>
      <div className="main-div">
        <h1>Welcome to Quizotopia!!</h1>

        <button onClick={() => setStart(true)}>
          Start Quiz
        </button>
      </div>
    </div>
  )
}

export default Home