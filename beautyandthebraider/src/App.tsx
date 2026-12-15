import { BookingPage } from "./pages/BookingPage";
import { HomePage } from "./pages/HomePage"
import {Routes, Route, Navigate} from 'react-router';
import { useState } from "react";
import { HairstylePage } from "./pages/HairstylePage";
import { AppointmentPage } from "./pages/AppointmentPage";

export type Hair = {
  id: number,
  name: string,
  descr: string,
  price: number,
  duration: number,
  categoryId: number,
  questions?: Question[],
  image?: string
};

export type Category = {
  id: number,
  name: string,
  image?: string
};

export type Question = {
  id: number,
  question: string,
  options: string[]
  priceAdjustments?: Record<string,number>
  timeAdjustments?: Record<string,number>
}


function App () {
  const [selectedHairStyle, setSelectedHairStyle] = useState<Hair | null>(null);
  const [selectedCategory, setSelectedCategories] = useState<Category |null>(null);
  const [answers, setAnswers] = useState <Record<number, string>>({});

  let totalPrice = selectedHairStyle?.price ?? 0;
  let totalTime = selectedHairStyle?.duration ?? 0;
  selectedHairStyle?.questions?.forEach((question) => {
    const answer = answers[question.id];
    totalPrice += question.priceAdjustments?.[answer] ?? 0; 
    totalTime += question.timeAdjustments?.[answer] ?? 0;
  })
  const [selectedTime, setSelectedTime] = useState<number | undefined>();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

 
  return(
    <Routes>
      <Route index element={<HomePage setSelectedCategories={setSelectedCategories}/>} />
      <Route path="hairpage" element={ 
        selectedCategory ? (
          <HairstylePage setSelectedHairStyle={setSelectedHairStyle} selectedCategory={selectedCategory} />
        ) : (
          <Navigate to="/index" replace />
        )
      }
      />
      <Route path="booking" element={
        selectedHairStyle ? (
          <BookingPage 
            selectedHairStyle = {selectedHairStyle} 
            answers = {answers} 
            setAnswers = {setAnswers} 
            totalPrice = {totalPrice}
            totalTime = {totalTime}
          /> 
        ) : (
          <Navigate to="/hairpage" replace />
        )} 
      />
      <Route path="appointment" element={
        <AppointmentPage 
          setSelectedDate={setSelectedDate}
          selectedDate={selectedDate}
          setSelectedTime={setSelectedTime}
          selectedTime={selectedTime}
        />
        } 
      />
    </Routes>
  )

}
export default App