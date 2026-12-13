import { Booking } from '../components/booking'
import type { Hair } from '../App';

export type BookingPageProps = {
  selectedHairStyle: Hair;
  answers: Record<number, string>
  setAnswers : React.Dispatch<React.SetStateAction<Record<number,string>>>;
  totalPrice : number,
  totalTime : number
};


export function BookingPage ({
  selectedHairStyle,
  answers,
  setAnswers,
  totalPrice,
  totalTime
  
}: BookingPageProps) {
  return(
    <>
      <title>BeautyAndTheBraider | Booking</title>
      <Booking 
        selectedHairStyle={selectedHairStyle}
        answers={answers}
        setAnswers={setAnswers}
        totalPrice={totalPrice}
        totalTime={totalTime}
      />
    </>
  )
}

