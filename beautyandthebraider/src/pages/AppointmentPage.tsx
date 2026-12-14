import { DayPicker } from "react-day-picker";
import { DisplayTimes } from "../components/displayTimes";

type AppointmentPageProps = {
  selectedDate: Date | undefined;
  setSelectedDate: (date:Date | undefined) => void;
}

export function AppointmentPage ({setSelectedDate, selectedDate}:AppointmentPageProps) {
  return (
    <>
      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={setSelectedDate}
      />
      <DisplayTimes />
    </>
  )
}