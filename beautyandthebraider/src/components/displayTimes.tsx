type DisplayTimesProps = {
  selectedDate: Date | undefined;
}

export function DisplayTimes ({selectedDate}) {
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
  
  return (
    <div>
      {selectedDate &&
        times.map((time) => (
          <button key={time} className="display-times">
            {timesFormatted(time)}
          </button>
        ))
      } 
    </div>
  )
}