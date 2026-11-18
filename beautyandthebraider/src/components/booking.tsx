
import type { Hair } from "../App";
import "./booking.css"
import "./hairstyles"


type BookingProps = {
  selectedHairStyle:Hair|null;
};

export function Booking ({ selectedHairStyle }:BookingProps) {
  
  return (
    <>
      {selectedHairStyle?.id === 1 && 
        <div>
          {selectedHairStyle.name}
          {selectedHairStyle.price}
          {
            selectedHairStyle?.questions?.map((questions) => (
              <div key={questions.id}> 
                <p>{questions.question}</p>
                {
                  questions.type === "text" ? (
                    <input type="text" />
                  ) : (
                    <input type="radio" />
                  )
                }
              </div>

            ))
            
          }
        </div>
      }
    </>
  )
}

