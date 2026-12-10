
import type { Hair } from "../App";
import "./booking.css"
import "./hairstyles"


type BookingProps = {
  selectedHairStyle:Hair|null;
};

export function Booking ({ selectedHairStyle }:BookingProps) {
  
  return (
    <> 
      {/* Whichever hairstyle is selected render this div*/}
      {selectedHairStyle && 
        <div>
          <div className="hair-header">
            {selectedHairStyle.name}
            {selectedHairStyle.descr}
          </div>
          {/* 
            For each element in the question object
            display a question and options
          */}
          {
            selectedHairStyle?.questions.map((questions) => (
              <div key={questions.id}> 
                <p className="hair-questions">{questions.question}</p>
                <div className="question-options">
                  {questions.options?.map((option) => (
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

