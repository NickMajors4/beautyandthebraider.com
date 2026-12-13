
import type { Hair } from "../App";
import "./booking.css"
import "./hairstyles"
import type { BookingPageProps } from "../pages/BookingPage";
import { Link } from "react-router";

export function Booking ({ 
  selectedHairStyle,
  answers,
  setAnswers
}:BookingPageProps) {
  const originalPrice = selectedHairStyle?.price;
  let finalPrice = selectedHairStyle?.price ?? 0;
  selectedHairStyle?.questions?.forEach((question) => {
    const answer = answers[question.id];
    finalPrice += question.priceAdjustments?.[answer] ?? 0; 
  }
  )
  
  return (
    <> 
      {/* Whichever hairstyle is selected render this div*/}
      {selectedHairStyle && 
        <div>
          <div className="hair-card-container">
            <p>{selectedHairStyle.name}</p>
            <p>Base Price: ${originalPrice}</p>
            <p>{selectedHairStyle.descr}</p>
          </div>
          {/* 
            For each element in the question object
            display a question and options
          */}
          {
            selectedHairStyle?.questions?.map((questions) => (
              <div key={questions.id}> 
                <p className="hair-questions">{questions.question}</p>
                <div className="question-options">
                  {
                  questions.options?.map((option) => (
                    <label key={option}>
                      <input 
                        type="radio" 
                        name={String(questions.id)} 
                        value={option} 
                        checked={answers[questions.id] === option}
                        onChange={() => setAnswers(prev => ({
                          ...prev,
                          [questions.id]:option
                        }))}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
            ))
          }
          <div className="total-price">Your current total: ${finalPrice}</div>
          <Link to="appointment">
            <button>Schedule Appointment Now!</button>
          </Link>
        </div>
      }
    </>
  )
}

