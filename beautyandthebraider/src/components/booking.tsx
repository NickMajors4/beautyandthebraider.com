
import type { Hair } from "../App";
import "./booking.css"
import "./hairstyles"


type BookingProps = {
  selectedHairStyle:Hair|null;
};

export function Booking ({ selectedHairStyle }:BookingProps) {
  let price = selectedHairStyle?.price;
  
  return (
    <> 
      {/* Whichever hairstyle is selected render this div*/}
      {selectedHairStyle && 
        <div>
          <div className="hair-card-container">
            <p>{selectedHairStyle.name}</p>
            <p>Base Price: ${price}</p>
            <p>{selectedHairStyle.descr}</p>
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
                      <input 
                        type="radio" 
                        name={String(questions.id)} 
                        value={option} 

                      />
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

