import { BookingPolicy } from "../components/bookingPolicy"
import { DepositPolicy } from "../components/depositPolicy"
import { Header } from "../components/header"
import type { Category } from "../App";
import { HairCategories } from "../components/categories";

export type CategoryProps = {
  setSelectedCategories: (category: Category) => void;
};

export function HomePage ({setSelectedCategories}: CategoryProps) {
  return(
    <>
      <title>BeautyAndTheBraider</title>
      <Header />
      <DepositPolicy />
      <BookingPolicy />
      <HairCategories setSelectedCategories={setSelectedCategories} />
    </>
  )
}

