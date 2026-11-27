import { q, pictograph, bars, tally } from './visuals'

// Graphs & data. Tier 1 = Grade 1 ch6 (pictographs), tier 2 = Grade 2 ch1
// (bar graphs with numbers), tier 3 = Grade 3 ch6 (tally marks, bar
// graphs, pictographs where one icon stands for several).

const SAME = '🟰 all the same'

const FRUIT = pictograph('Favorite fruit', [['🍎 Apple', '🍎', 4], ['🍌 Banana', '🍌', 6], ['🍇 Grape', '🍇', 2]])
const PETS = pictograph('Our pets', [['🐶 Dog', '🐶', 3], ['🐱 Cat', '🐱', 5], ['🐟 Fish', '🐟', 1]])
const WEATHER = pictograph('Weather this week', [['☀️ Sunny', '☀️', 4], ['🌧️ Rainy', '🌧️', 2]])
const COLORS = pictograph('Favorite color', [['Red', '🔴', 3], ['Blue', '🔵', 6], ['Green', '🟢', 4]])
const TOYS = pictograph('Toys in the box', [['🚗 Cars', '🚗', 3], ['⚽ Balls', '⚽', 5]])
const BOOKS = pictograph('Books read', [['Sara', '📖', 4], ['Omar', '📖', 2]])
const SNACKS = pictograph('Snacks', [['🍪 Cookies', '🍪', 5], ['🍰 Cakes', '🍰', 5], ['🍩 Donuts', '🍩', 2]])

const PET_SURVEY = bars('Pet survey', [['🐶 Dogs', 12], ['🐱 Cats', 9], ['🐟 Fish', 5]])
const ICE_CREAM = bars('Ice creams sold', [['Mon', 20], ['Tue', 35], ['Wed', 15]])
const FRUIT_STAND = bars('Fruit sold', [['🍎 Apples', 14], ['🍌 Bananas', 22], ['🍇 Grapes', 9]])
const SPORTS = bars('Favorite sport', [['⚽ Football', 18], ['🏀 Basketball', 11], ['🏊 Swimming', 7]])
const MONTH = bars('Weather this month', [['☀️ Sunny', 16], ['🌧️ Rainy', 9], ['☁️ Cloudy', 5]])
const JUICE = bars('Favorite juice', [['🍊 Orange', 15], ['🍏 Apple', 8], ['🥭 Mango', 11]])

const TALLY_PETS = tally('Pets owned', [['🐶 Dogs', 4], ['🐱 Cats', 5], ['🐟 Fish', 2]])
const TALLY_FRUIT = tally('Fruit sold', [['🍎 Apples', 6], ['🍌 Bananas', 4], ['🍇 Grapes', 3]])
const TALLY_CARS = tally('Cars passing', [['🔴 Red', 8], ['🔵 Blue', 4], ['⚪ White', 5]])
const BIG_FRUIT = bars('Fruit sold', [['🍎 Apples', 30], ['🍌 Bananas', 45], ['🍇 Grapes', 20]])
const WEEKS = bars('Books read', [['Week 1', 12], ['Week 2', 18], ['Week 3', 15]])
const BIG_SPORTS = bars('Favorite sport', [['⚽ Football', 22], ['🏀 Basketball', 14], ['🏊 Swimming', 10]])
const STARS = pictograph('Books read', [['Ali', '⭐', 3], ['Mai', '⭐', 5]], '⭐ = 2 books')
const BASKETS = pictograph('Apples picked', [['Basket A', '🍎', 4], ['Basket B', '🍎', 2]], '🍎 = 5 apples')

export const DATA_REPRESENTATION_BANK = {
  1: [
    q('Which fruit got the most votes?', ['🍎 Apple', '🍌 Banana', '🍇 Grape', SAME], '🍌 Banana', FRUIT),
    q('Which fruit got the fewest votes?', ['🍎 Apple', '🍌 Banana', '🍇 Grape', SAME], '🍇 Grape', FRUIT),
    q('How many votes did 🍎 get?', [3, 4, 5, 6], 4, FRUIT),
    q('How many more 🍌 than 🍇?', [2, 3, 4, 6], 4, FRUIT),
    q('How many children have a cat?', [3, 4, 5, 1], 5, PETS),
    q('How many children have a dog?', [1, 2, 3, 5], 3, PETS),
    q('Which pet is the fewest?', ['🐶 Dog', '🐱 Cat', '🐟 Fish', SAME], '🐟 Fish', PETS),
    q('How many more sunny days than rainy days?', [1, 2, 3, 4], 2, WEATHER),
    q('How many sunny days?', [2, 3, 4, 6], 4, WEATHER),
    q('How many days in all?', [4, 5, 6, 7], 6, WEATHER),
    q('Which color is the most popular?', ['Red', 'Blue', 'Green', SAME], 'Blue', COLORS),
    q('How many more chose 🟢 than 🔴?', [1, 2, 3, 4], 1, COLORS),
    q('How many balls are there?', [3, 4, 5, 8], 5, TOYS),
    q('How many toys in all?', [5, 7, 8, 9], 8, TOYS),
    q('Who read more books?', ['Sara', 'Omar', 'the same', 'nobody'], 'Sara', BOOKS),
    q('How many more books did Sara read?', [1, 2, 3, 4], 2, BOOKS),
    q('Which two are the same?', ['🍪 and 🍰', '🍪 and 🍩', '🍰 and 🍩', 'none'], '🍪 and 🍰', SNACKS),
    q('How many snacks in all?', [10, 11, 12, 7], 12, SNACKS),
  ],
  2: [
    q('How many chose cats?', [9, 12, 5, 21], 9, PET_SURVEY),
    q('How many more dogs than fish?', [5, 6, 7, 17], 7, PET_SURVEY),
    q('How many children answered in all?', [21, 24, 26, 20], 26, PET_SURVEY),
    q('Which pet got the fewest votes?', ['🐶 Dogs', '🐱 Cats', '🐟 Fish', SAME], '🐟 Fish', PET_SURVEY),
    q('Which day sold the fewest?', ['Mon', 'Tue', 'Wed', SAME], 'Wed', ICE_CREAM),
    q('How many were sold in all?', [60, 65, 70, 75], 70, ICE_CREAM),
    q('How many more on Tue than Mon?', [5, 10, 15, 55], 15, ICE_CREAM),
    q('Which fruit sold the most?', ['🍎 Apples', '🍌 Bananas', '🍇 Grapes', SAME], '🍌 Bananas', FRUIT_STAND),
    q('How many more bananas than grapes?', [11, 12, 13, 14], 13, FRUIT_STAND),
    q('How many apples were sold?', [12, 14, 16, 22], 14, FRUIT_STAND),
    q('Which sport is the least popular?', ['⚽ Football', '🏀 Basketball', '🏊 Swimming', SAME], '🏊 Swimming', SPORTS),
    q('How many students voted in all?', [34, 36, 38, 30], 36, SPORTS),
    q('How many more chose ⚽ than 🏀?', [5, 6, 7, 29], 7, SPORTS),
    q('How many more sunny days than cloudy?', [9, 10, 11, 12], 11, MONTH),
    q('How many rainy days?', [5, 9, 16, 7], 9, MONTH),
    q('How many days in all?', [28, 30, 31, 25], 30, MONTH),
    q('Which juice is the most popular?', ['🍊 Orange', '🍏 Apple', '🥭 Mango', SAME], '🍊 Orange', JUICE),
    q('How many more chose 🥭 than 🍏?', [3, 4, 7, 19], 3, JUICE),
  ],
  3: [
    q('Read the tally. How many dogs?', [2, 4, 5, 11], 4, TALLY_PETS),
    q('Read the tally. Which pet is the least?', ['🐶 Dogs', '🐱 Cats', '🐟 Fish', SAME], '🐟 Fish', TALLY_PETS),
    q('Read the tally. Which pet is the most?', ['🐶 Dogs', '🐱 Cats', '🐟 Fish', SAME], '🐱 Cats', TALLY_PETS),
    q('Read the tally. How many pets in all?', [10, 11, 12, 9], 11, TALLY_PETS),
    q('Read the tally. How many apples?', [4, 5, 6, 7], 6, TALLY_FRUIT),
    q('Read the tally. How many more 🍎 than 🍇?', [2, 3, 4, 9], 3, TALLY_FRUIT),
    q('Read the tally. How many red cars?', [8, 7, 9, 5], 8, TALLY_CARS),
    q('Read the tally. How many cars in all?', [17, 16, 18, 13], 17, TALLY_CARS),
    q('Which fruit sold the most?', ['🍎 Apples', '🍌 Bananas', '🍇 Grapes', SAME], '🍌 Bananas', BIG_FRUIT),
    q('How many more bananas than grapes?', [15, 20, 25, 10], 25, BIG_FRUIT),
    q('How many fruits were sold in all?', [85, 95, 90, 100], 95, BIG_FRUIT),
    q('How many books in all?', [35, 40, 45, 50], 45, WEEKS),
    q('Which week had the most books?', ['Week 1', 'Week 2', 'Week 3', SAME], 'Week 2', WEEKS),
    q('How many students in all?', [44, 46, 48, 36], 46, BIG_SPORTS),
    q('How many books did Ali read?', [3, 5, 6, 8], 6, STARS),
    q('How many books did Mai read?', [5, 7, 10, 12], 10, STARS),
    q('How many apples in Basket A?', [4, 9, 20, 25], 20, BASKETS),
    q('How many more apples in A than B?', [2, 5, 10, 15], 10, BASKETS),
  ],
}
