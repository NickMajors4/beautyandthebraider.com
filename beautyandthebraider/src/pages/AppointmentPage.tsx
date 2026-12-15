import { DayPicker } from "react-day-picker";
import { DisplayTimes } from "../components/displayTimes";
import "react-day-picker/style.css";
import { BookingCalendar } from "../components/bookingCalendar";
export type AppointmentPageProps = {
  selectedDate: Date | undefined;
  setSelectedDate: (date:Date | undefined) => void;
}

export function AppointmentPage ({setSelectedDate, selectedDate}:AppointmentPageProps) {
  return (
    <>
      <BookingCalendar 
        setSelectedDate={setSelectedDate}
        selectedDate={selectedDate}
      />
      <DisplayTimes 
        selectedDate={selectedDate}
      />
    </>
  )
}