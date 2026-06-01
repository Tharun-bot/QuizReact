import React from 'react'
import { questionBank } from '../../services/questions.js'
import Button from '../../components/Button/Button.jsx'
import "./Quiz.css"

const Quiz = ({ index, score, onAnswer }) => {
  const question = questionBank[index]

  return (
    <div className="quiz-screen">
      <div className="question-container">
        <h1>
          Question {index + 1}: {question.question}
        </h1>

        <Button
          option={question.options[0]}
          onClick={() => onAnswer(question.options[0])}
        />

        <Button
          option={question.options[1]}
          onClick={() => onAnswer(question.options[1])}
        />

        <Button
          option={question.options[2]}
          onClick={() => onAnswer(question.options[2])}
        />

        <Button
          option={question.options[3]}
          onClick={() => onAnswer(question.options[3])}
        />

        <br />

        <h3>Score: {score}</h3>
      </div>
    </div>
  )
}

export default Quiz