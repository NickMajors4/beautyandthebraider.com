import { Booking } from '../components/booking'
import type { Hair } from '../App';

export type BookingPageProps = {
  selectedHairStyle:Hair | null;
  answers: Record<number, string>
  setAnswers : React.Dispatch<React.SetStateAction<Record<number,string>>>;
};


export function BookingPage ({
  selectedHairStyle,
  answers,
  setAnswers
  
}: BookingPageProps) {
  return(
    <>
      <title>BeautyAndTheBraider | Booking</title>
      <Booking 
        selectedHairStyle={selectedHairStyle}
        answers={answers}
        setAnswers={setAnswers}
      />
    </>
  )
}

