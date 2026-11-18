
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
            selectedHairStyle?.questions?.map((questions) => (
              <div key={questions.id}> 
                <p>{questions.question}</p>
              </div>

            ))
            
          }
        </div>
      }
    </>
  )
}

