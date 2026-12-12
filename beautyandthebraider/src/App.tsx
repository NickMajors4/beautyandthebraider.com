import { BookingPage } from "./pages/BookingPage";
import { HomePage } from "./pages/HomePage"
import {Routes, Route} from 'react-router';
import { useState } from "react";
import { HairstylePage } from "./pages/HairstylePage";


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
  return(
    <Routes>
      <Route index element={<HomePage setSelectedCategories={setSelectedCategories}/>} />
      <Route path="hairpage" element={<HairstylePage 
        setSelectedHairStyle={setSelectedHairStyle}
        selectedCategory={selectedCategory}
        />}
      />
      <Route path="booking" element={<BookingPage 
        selectedHairStyle = {selectedHairStyle}
        answers = {answers}
        setAnswers = {setAnswers}
        />} 
      />
    </Routes>
  )
}

export default App