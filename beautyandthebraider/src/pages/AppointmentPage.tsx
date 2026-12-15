import { DisplayTimes } from "../components/displayTimes";
import "react-day-picker/style.css";
import { BookingCalendar } from "../components/bookingCalendar";

export type AppointmentPageProps = {
  selectedDate: Date | undefined;
  setSelectedDate: (date:Date | undefined) => void;
  selectedTime: number | undefined;
  setSelectedTime: (time:number | undefined) => void;
}

export function AppointmentPage ({setSelectedDate, selectedDate, setSelectedTime, selectedTime}:AppointmentPageProps) {
  return (
    <>
      <BookingCalendar 
        setSelectedDate={setSelectedDate}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
      />
      <DisplayTimes 
        selectedDate={selectedDate}
        setSelectedTime={setSelectedTime}
        selectedTime={selectedTime}
      />
    </>
  )
}