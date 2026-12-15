import  React  from 'react'
import type { AppointmentPageProps } from '../pages/AppointmentPage';
import { format } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import "react-day-picker/style.css";
import "./bookingCalendar.css"


export function BookingCalendar({setSelectedDate, selectedDate}: AppointmentPageProps) {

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