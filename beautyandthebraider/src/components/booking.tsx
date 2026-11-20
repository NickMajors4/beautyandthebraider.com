
import type { Hair } from "../App";
import "./booking.css"
import "./hairstyles"


type BookingProps = {
  selectedHairStyle:Hair|null;
};

export function Booking ({ selectedHairStyle }:BookingProps) {
  
  return (
    <>
      {selectedHairStyle && 
        <div>
          {selectedHairStyle.name}
          {selectedHairStyle.price}
          
          {
            selectedHairStyle?.questions.map((questions) => (
              <div key={questions.id}> 
                <p className="hair-questions">{questions.question}</p>
                <div className="question-options">
                  {questions.options.map((option) => (
                    <label key={option}>
                      <input type="radio" name="size_options" value={option} />
                      {option}
                    </label>
                  ))}
                </div>
              </div>
              
            ))
            
          }
        </div>
      }
    </>
  )
}

