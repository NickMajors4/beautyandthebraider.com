import { DayPicker } from 'react-day-picker';
import "react-day-picker/style.css";
import "./bookingCalendar.css"

type BookingCalendarProps = {
  selectedDate: Date | undefined;
  setSelectedDate: (date:Date | undefined) => void;
  selectedTime: number | undefined;
}
export function BookingCalendar({setSelectedDate, selectedDate,selectedTime}: BookingCalendarProps) {

  const footer = !selectedDate ? "Please select a Date" : 
  <p>
    You selected {selectedDate?.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    })}
  </p>;

  return (
    <DayPicker
      className="calendar"
      navLayout='around'
      mode="single"
      selected={selectedDate}
      onSelect={setSelectedDate}
      footer={footer}
    />
  )
}