import type { Hair } from "../App";

export const hairstyle: Hair[] = [
  { 
    id: 1, 
    name: "Boho Bob", 
    categoryId: 1,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Smedium", "Medium", "Large"]
      },
      {
        id: 2,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho(+ $15.00)", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho"]
      },
      {
        id: 3,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Color 350 (deep wave only)", "Mixed Color"]
      },
      {
        id: 4,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  },
  { id: 2, 
    name: "Boho Knotless", 
    categoryId: 1,
    questions: [
      {
        id: 1,
        question: "Select Size:",
        options: ["Small", "Smedium", "Medium", "Large"]
      },
      {
        id: 2,
        question: "Select Length:",
        options: ["Mid-Back (default Length)", "Waist Length (+ $25.00)", "Butt Length (+ $40.00)", "Thigh Length (+ $80.00)", "Knee Length (+ $130.00)"]
      },
      {
        id: 3,
        question: "Select Curl Pattern:",
        options: ["Body Wave Boho(+ $15.00)", "Deep Wave Boho", "Loose Wave Boho", "Water Wave Boho", "Wet And Wavy Boho (Colors 1B And 4)"]
      },
      {
        id: 4,
        question: "Select Color (Select Mixed Colors to see mixed color options):",
        options: ["Color 1", "Color 1B", "Color 2", "Color 4", "Color 27", "Color 30", "Color 350 (deep wave only)", "Mixed Color"]
      },
      {
        id:5,
        question: "Curly Ends (Optional):",
        options: ["Curly Ends (+ $5.00)", "French Curls (+ $35.00)"]
      }
      ,
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  },
  { id: 3, name: "Miracle Knotless", categoryId: 1 },
  { id: 4, name: "Bora Bora Knotless", categoryId: 1 },
  { id: 5, name: "Knotless", categoryId: 2 },
  { id: 6, name: "Short Knotless w/ Beads", categoryId: 2 },
  { id: 7, name: "Small Alicia Keys w/ Designs", categoryId: 3 },
  { id: 8, name: "10-12 Stitch Braids", categoryId: 3 },
  { id: 9, name: "8 Stitch Braids", categoryId: 3 },
  { id: 10, name: "Zig-Zag Stitch Braids", categoryId: 3 },
  { id: 11, name: "Half Head Stitch Braids", categoryId: 3 },
  { id: 12, name: "4 Braids + Quick-weave", categoryId: 3 },
  { id: 13, name: "Small Zig-Zag Stitch Braids", categoryId: 3 },
  { id: 14, name: "Half Stitch, Half Quick Weave", categoryId: 3 },
  { id: 15, name: "Tribal Braids", categoryId: 4 },
  { id: 16, name: "Slick Ponytail", categoryId: 5 },
  { id: 17, name: "Half Up Half Down", categoryId: 5 },
  { id: 18, name: "Medium Parts", categoryId: 6 },
  { id: 19, name: "SMedium Parts", categoryId: 6 },
  { id: 20, name: "Small Parts", categoryId: 6 },
  { id: 21, name: "Natural Mini Braids", categoryId: 7 },
  { id: 22, name: "Natural Mini Twists", categoryId: 7 },
  { id: 23, name: "Kids Knotless", categoryId: 7 },
  { id: 23, name: "Kids Fulani Braids", categoryId: 7 },
  { id: 24, name: "Kids Braided Ponytail", categoryId: 7 },
  { id: 25, name: "Kids Stitch Braids", categoryId: 7 },
  { id: 26, name: "Kids Two Braided Ponytails", categoryId: 7 },
  { id: 27, name: "Kids Natural Two Strand Twists", categoryId: 7 }
]