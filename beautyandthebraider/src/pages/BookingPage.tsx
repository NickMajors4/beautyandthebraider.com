import { Booking } from '../components/booking'
import type { Hair } from '../App';

export type BookingPageProps = {
  selectedHairStyle:Hair | null;
};


export function BookingPage ({selectedHairStyle}: BookingPageProps) {
  return(
    <>
      <title>BeautyAndTheBraider | Booking</title>
      <Booking selectedHairStyle={selectedHairStyle}/>
    </>
  )
}

