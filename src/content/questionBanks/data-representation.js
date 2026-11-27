export const DATA_REPRESENTATION_BANK = {
  "1": [
    {
      "prompt": "Favorite fruit:\nApple 🍎🍎🍎🍎\nBanana 🍌🍌🍌🍌🍌🍌\nGrape 🍇🍇 — which fruit got the most votes?",
      "choices": ["apple", "banana", "grape", "all equal"],
      "answer": "banana"
    },
    {
      "prompt": "Favorite fruit:\nApple 🍎🍎🍎🍎\nBanana 🍌🍌🍌🍌🍌🍌\nGrape 🍇🍇 — which fruit got the fewest votes?",
      "choices": ["apple", "banana", "grape", "all equal"],
      "answer": "grape"
    },
    {
      "prompt": "Pets owned:\nDog 🐶🐶🐶\nCat 🐱🐱🐱🐱🐱\nFish 🐟 — how many children own a cat?",
      "choices": [3, 4, 5, 1],
      "answer": 5
    },
    {
      "prompt": "Pets owned:\nDog 🐶🐶🐶\nCat 🐱🐱🐱🐱🐱\nFish 🐟 — how many children own a dog?",
      "choices": [1, 2, 3, 5],
      "answer": 3
    },
    {
      "prompt": "Weather this week:\n☀️☀️☀️☀️\n🌧️🌧️ — how many more sunny days than rainy days?",
      "choices": [1, 2, 3, 4],
      "answer": 2
    },
    {
      "prompt": "Weather this week:\n☀️☀️☀️☀️\n🌧️🌧️ — how many sunny days were there?",
      "choices": [2, 3, 4, 6],
      "answer": 4
    },
    {
      "prompt": "Favorite color:\nRed 🔴🔴🔴\nBlue 🔵🔵🔵🔵🔵🔵\nGreen 🟢🟢🟢🟢 — which color is the most popular?",
      "choices": ["red", "blue", "green", "all equal"],
      "answer": "blue"
    },
    {
      "prompt": "Favorite color:\nRed 🔴🔴🔴\nBlue 🔵🔵🔵🔵🔵🔵\nGreen 🟢🟢🟢🟢 — how many more chose green than red?",
      "choices": [1, 2, 3, 4],
      "answer": 1
    },
    {
      "prompt": "Books read this month:\nSara 📖📖📖📖\nOmar 📖📖 — who read more books?",
      "choices": ["Sara", "Omar", "they're equal", "neither"],
      "answer": "Sara"
    },
    {
      "prompt": "Books read this month:\nSara 📖📖📖📖\nOmar 📖📖 — how many more books did Sara read than Omar?",
      "choices": [1, 2, 3, 4],
      "answer": 2
    }
  ],
  "2": [
    {
      "prompt": "Pet survey — Dogs: 12, Cats: 9, Fish: 5. How many chose cats?",
      "choices": [9, 12, 5, 21],
      "answer": 9
    },
    {
      "prompt": "Pet survey — Dogs: 12, Cats: 9, Fish: 5. How many more dogs than fish?",
      "choices": [5, 6, 7, 17],
      "answer": 7
    },
    {
      "prompt": "Pet survey — Dogs: 12, Cats: 9, Fish: 5. How many children answered in total?",
      "choices": [21, 24, 26, 20],
      "answer": 26
    },
    {
      "prompt": "Sales this week — Mon: 20, Tue: 35, Wed: 15. Which day had the least?",
      "choices": ["Mon", "Tue", "Wed", "Thu"],
      "answer": "Wed"
    },
    {
      "prompt": "Sales this week — Mon: 20, Tue: 35, Wed: 15. How many were sold in total?",
      "choices": [60, 65, 70, 75],
      "answer": 70
    },
    {
      "prompt": "Fruit stand — Apples: 14, Bananas: 22, Grapes: 9. Which fruit sold the most?",
      "choices": ["Apples", "Bananas", "Grapes", "Oranges"],
      "answer": "Bananas"
    },
    {
      "prompt": "Fruit stand — Apples: 14, Bananas: 22, Grapes: 9. How many more bananas than grapes were sold?",
      "choices": [11, 12, 13, 14],
      "answer": 13
    },
    {
      "prompt": "Class votes — Football: 18, Basketball: 11, Swimming: 7. Which was the least popular?",
      "choices": ["Football", "Basketball", "Swimming", "Tennis"],
      "answer": "Swimming"
    },
    {
      "prompt": "Class votes — Football: 18, Basketball: 11, Swimming: 7. How many students voted in total?",
      "choices": [34, 36, 38, 30],
      "answer": 36
    },
    {
      "prompt": "Weather this month — Sunny: 16, Rainy: 9, Cloudy: 5. How many more sunny days than cloudy days?",
      "choices": [9, 10, 11, 12],
      "answer": 11
    }
  ],
  "3": [
    {
      "prompt": "Tally marks for pets owned: Dogs |||| , Cats ||||| , Fish || . How many children own a dog?",
      "choices": [2, 4, 5, 11],
      "answer": 4
    },
    {
      "prompt": "Tally marks for pets owned: Dogs |||| , Cats ||||| , Fish || . Which pet is the least owned?",
      "choices": ["dogs", "cats", "fish", "all equal"],
      "answer": "fish"
    },
    {
      "prompt": "Tally marks for fruit sold: Apples ||||| | , Bananas |||| , Grapes ||| . How many apples were sold?",
      "choices": [4, 5, 6, 7],
      "answer": 6
    },
    {
      "prompt": "Bar graph of fruit sold: Apples 30, Bananas 45, Grapes 20. Which fruit sold the most?",
      "choices": ["apples", "bananas", "grapes", "all equal"],
      "answer": "bananas"
    },
    {
      "prompt": "Bar graph of fruit sold: Apples 30, Bananas 45, Grapes 20. How many more bananas than grapes were sold?",
      "choices": [15, 20, 25, 10],
      "answer": 25
    },
    {
      "prompt": "Table of books read — Week 1: 12, Week 2: 18, Week 3: 15. How many books in total?",
      "choices": [35, 40, 45, 50],
      "answer": 45
    },
    {
      "prompt": "Table of books read — Week 1: 12, Week 2: 18, Week 3: 15. Which week had the most?",
      "choices": ["Week 1", "Week 2", "Week 3", "all equal"],
      "answer": "Week 2"
    },
    {
      "prompt": "Bar graph of favorite sports: Football 22, Basketball 14, Swimming 9. How many students in total?",
      "choices": [40, 42, 45, 47],
      "answer": 45
    }
  ]
}
