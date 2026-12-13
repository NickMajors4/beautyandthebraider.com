import  React  from 'react'
import { format } from 'date-fns';
import { DayPicker } from 'react-day-picker';

export function DatePicker() {
  const [selectedDate, setSelectedDate] = React.useState<Date>();

  let footer = <p>Please pick your appointment date.</p>;
  if (selectedDate) {
    footer = <p>You appointment date is {format(selectedDate, 'PP')}.</p>;
  }
  return (
    <div className='appointment-calendar'>
      <DayPicker
        mode="single"
        selected={selectedDate}
        onSelect={setSelectedDate}
        footer={footer}
      />
    </div>
  );
}