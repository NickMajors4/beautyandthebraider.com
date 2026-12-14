import "./booking.css"
import "./hairstyles"
import type { BookingPageProps } from "../pages/BookingPage";
import { Link } from "react-router";
export function Booking ({ 
  selectedHairStyle,
  answers,
  setAnswers,
  totalPrice,
  totalTime
}:BookingPageProps) {

  function FormatTimes (minutes: number) {
    const hour = Math.floor(minutes/60);
    const mins = minutes % 60;
    const displayMinutes = mins === 0 ? "" : `${mins} minutes`
    return `${hour} hours ${displayMinutes}`   
  }
  return (
    <> 
      {/* Whichever hairstyle is selected render this div*/}
      {selectedHairStyle && 
        <div>
          <div className="hair-card-container">
            <p>{selectedHairStyle.name}</p>
            <p>Base Price: ${selectedHairStyle.price}</p>
            <p>Appointment Length: {FormatTimes(selectedHairStyle.duration)}</p>
            <p></p>
            <p>{selectedHairStyle.descr}</p>
          </div>
          {/* 
            For each element in the question object
            display a question and options
          */}
          {
            selectedHairStyle.questions?.map((questions) => (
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
          <div className="total-price">Your Current Total: ${totalPrice}</div>
          <div className="total-time">Your Current Appointment Length: {FormatTimes(totalTime)}</div>
          <Link to="/appointment">
            Schedule Appointment Now!
          </Link>
        </div>
      }
    </>
  )
}

