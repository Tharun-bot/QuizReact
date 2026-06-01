import React, { useState } from 'react'
import Home from './pages/Home/Home'
import Quiz from './pages/Quiz/Quiz'
import { questionBank } from './services/questions'

const App = () => {
  const [start, setStart] = useState(false)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)

  const handleAnswer = (clickedOption) => {
    if (answered) return

    if (clickedOption === questionBank[index].correct_option) {
      setScore(prev => prev + 1)
    }

    setAnswered(true)
  }

  const handleNext = () => {
    if (index < questionBank.length - 1) {
      setIndex(prev => prev + 1)
      setAnswered(false)
    }
  }

  const handleFinish = () => {
    setIndex(questionBank.length)
  }

  // Show Home Page
  if (!start) {
    return <Home setStart={setStart} />
  }

  // Show Result Page
  if (index >= questionBank.length) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#f4f4f4'
        }}
      >
        <div
          style={{
            background: 'white',
            padding: '40px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}
        >
          <h1>🎉 Quiz Finished!</h1>
          <h2>
            Score: {score}/{questionBank.length}
          </h2>

          <button
            onClick={() => {
              setIndex(0)
              setScore(0)
              setAnswered(false)
              setStart(false)
            }}
            style={{
              marginTop: '20px',
              padding: '12px 20px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Restart Quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Quiz
        index={index}
        score={score}
        onAnswer={handleAnswer}
      />

      {answered && index < questionBank.length - 1 && (
        <button
          onClick={handleNext}
          style={{
            display: 'block',
            margin: '20px auto',
            width: '150px',
            padding: '10px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Next
        </button>
      )}

      {answered && index === questionBank.length - 1 && (
        <button
          onClick={handleFinish}
          style={{
            display: 'block',
            margin: '20px auto',
            width: '150px',
            padding: '10px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}
        >
          Finish Quiz
        </button>
      )}
    </div>
  )
}

export default App