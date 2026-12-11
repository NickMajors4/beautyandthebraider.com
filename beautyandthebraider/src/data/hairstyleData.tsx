import type { Hair } from "../App";

export const hairstyle: Hair[] = [
  { 
    id: 1, 
    name: "Boho Bob", 
    descr: 
    `
      Hair is included in the colors listed. 
      If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 1,
    price: 225, 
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
  { 
    id: 2, 
    name: "Boho Knotless", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 1,
    price: 230,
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
        question: "Curly Ends (Optional): ",
        options: ["Curly Ends (+ $5.00)", "French Curls (+ $35.00)"]
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  },
  { 
    id: 3, 
    name: "Miracle Knotless", 
    descr:  
    `
      Hair is not included for this style.
      You'll need to provide at least 3 bundles of feather crochet hair for a full look.
      The default size is medium, please select add-ons if you would like smaller parts.

      *NO Braiding Hair Is Used For This Style*
      - Your natural hair will be braided with Human Hair bundles braided in.
    `,
    categoryId: 1, 
    price: 145,
    questions: [
      {
        id: 1,
        question: "Select Size: ",
        options: ["Small", "Smedium", "Medium", "Large"]
      },
      {
        id: 2,
        question: "Select Length: ",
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  },
  { 
    id: 4, 
    name: "Bora Bora Knotless",
    descr: `Hair is included in the colors listed. The sizing for this style is Smedium`, 
    categoryId: 1,
    price: 575,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  },
  { 
    id: 5, 
    name: "Knotless", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 2,
    price: 180,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 6, 
    name: "Short Knotless w/ Beads", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
      You must bring the beads of your choice for this style, 3 Large Packs.
    `,
    categoryId: 2,
    price: 200,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 7, 
    name: "Small Alicia Keys w/ Designs", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 235,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 8, 
    name: "10-12 Stitch Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 155,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 9, 
    name: "8 Stitch Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 120,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 10, 
    name: "Zig-Zag Stitch Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 3,
    price: 210,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 11, 
    name: "Half Head Stitch Braids", 
    descr: "This style includes the stitch braid design of your choice at the top with your natural hair & a braid down in the back.",
    categoryId: 3,
    price: 85,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 12,
    name: "4 Braids + Quick-weave",
    descr: "Hair is not included for this style. You'll need to bring 3 bundles for the QW in the back.", 
    categoryId: 3,
    price: 125,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 13, 
    name: "Half Stitch, Half Quick Weave", 
    descr: 
    `
      Bundles are not included for this style.
      You'll need to bring 3 bundles of your choice for the QW in the back
    `,
    categoryId: 3,
    price: 170,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 14, 
    name: "Tribal Braids", 
    descr: 
    `
      Hair is included in the colors listed. If you want a color that is not listed you will have to bring your own hair. 
      There is no price difference.
    `,
    categoryId: 4,
    price:255,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 15, 
    name: "Slick Ponytail", 
    descr: 
    `
      Hair is not included for this style.
      You'll need 2 bundles of Organique or the bundles of your choice.
    `,
    categoryId: 5,
    price: 85,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 16, 
    name: "Half Up Half Down", 
    descr:
    `
      Hair is not included for this style.
      You'll need 3-4 bundles of Organique or the bundles of your choice.
    `,
    categoryId: 5,
    price: 100,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 17, 
    name: "Medium Parts",
    descr: "", 
    categoryId: 6,
    price: 70,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 18, 
    name: "SMedium Parts", 
    descr: "hey",
    categoryId: 6,
    price: 85,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 19, 
    name: "Small Parts", 
    descr: "hey",
    categoryId: 6,
    price: 100,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 20, 
    name: "Natural Mini Braids", 
    descr: 
    `
      This protective style is done using your natural hair with NO braiding hair added. This style is great for clients who want a lightweight, soft, versatile look with no additional hair added.
    `,
    categoryId: 7,
    price: 150,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 21, 
    name: "Natural Mini Twists",
    descr: 
    `
      This protective style is done using your natural hair with NO braiding hair added. This style is great for clients who want a lightweight, soft, versatile look with no additional hair added.
    `, 
    categoryId: 7,
    price: 150,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 22, 
    name: "Kids Knotless", 
    descr: "hey",
    categoryId: 7, 
    price: 90,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 23, 
    name: "Kids Fulani Braids", 
    descr: "hey",
    categoryId: 7,
    price: 100,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 24, 
    name: "Kids Braided Ponytail", 
    descr: "hey",
    categoryId: 7,
    price: 60,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  },
  { 
    id: 25, 
    name: "Kids Stitch Braids", 
    descr: "hey",
    categoryId: 7,
    price: 60,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  },
  { 
    id: 26, 
    name: "Kids Two Braided Ponytails", 
    descr: "hey",
    categoryId: 7,
    price: 80,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
   },
  { 
    id: 27, 
    name: "Kids Natural Two Strand Twists", 
    descr: "hey",
    categoryId: 7,
    price: 75,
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
      },
      {
        id: 6,
        question: "Extra bundles (optional):",
        options: ["1 Extra Boho Bundle (+ $70.00)", "2 Extra Boho Bundle (+ $135.00)"]
      }
    ]
  }
]