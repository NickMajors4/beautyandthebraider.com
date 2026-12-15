import type { AppointmentPageProps } from "../pages/AppointmentPage";

type DisplayTimesProps = {
  selectedDate: Date | undefined;
  setSelectedTime: (time:number | undefined) => void;
  selectedTime: number | undefined;
}

export function DisplayTimes ({selectedDate, setSelectedTime, selectedTime}:DisplayTimesProps) {
  function timesFormatted (minutes: number) {
    const hour = Math.floor(minutes/60);
    const mins = minutes % 60;
    const morningOrEvening = hour >= 12 ? "PM" : "AM"

    const displayHour = hour % 12 || 12;
    const displayMins = mins === 0 ? "00" : mins;
    return `${displayHour}:${displayMins} ${morningOrEvening}`   
  }

  const times: number[] = [];
  const startTime = 480;
  const endTime =  1080;
  for(let i = startTime; i <= endTime; i += 30) {
    times.push(i);
  }
  
  const userChoice = !selectedTime ? "Please select a time" : 
  <p>
    You selected: {selectedTime}
  </p>

  return (
    <div>
      {selectedDate &&
        <>
          <p>{userChoice}</p>
          {
            times.map((time) => (
              <button 
                key={time} 
                className="display-times"
                onClick={() => setSelectedTime(time)}
              >
                {timesFormatted(time)}
              </button>
            ))
          }
        </>
      } 
      
    </div>
  )
}