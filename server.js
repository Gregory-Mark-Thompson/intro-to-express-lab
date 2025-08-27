const express = require('express');

const app = express();


app.listen(3000, () => {
  console.log('Listening on port 3000');
});


//Exercise 1: Greeting Message

app.get('/greetings/:name', (req, res) => {
  res.send(`I've been waiting for you, ${req.params.name}!<br>We meet again at last.<br>The circle is now complete.<br>When I left you, I was but the learner.<br>Now, I am the master.`);
});



//Exercise 2: Rolling Dice

const validator = require('validator');

function rollDice(numberEntered) {
    return Math.round(Math.random() * numberEntered);
};

/*
At first, I just used the same dice rolling function that I used in my very simple horse racing game.
But then, I noticed that the instructions asked for the result to be between the number and 0, so I changed it
to Math.round, which is an elegant change that solves the prompt nicely.
*/

app.get('/roll/:inputNum', (req, res) => {
    const storedReq = req.params.inputNum;
    if (!validator.isInt(req.params.inputNum)) {
        res.send(`You must specify a number.<br>${req.params.inputNum} is not a number.<br>Input a positive whole number.`);
    } else {
        let inputNumParsed = parseInt(storedReq);
        res.send(`You rolled a ${rollDice(inputNumParsed)}`);
    };
});



// Exercise 3: I Want THAT One!

const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 },
];

app.get('/collectibles/:inputNum', (req, res) => {
  let inputNumParsed = parseInt(req.params.inputNum);
  if (collectibles[inputNumParsed]) {
    res.send(`So, you want the ${collectibles[inputNumParsed].name}?<br>For $${collectibles[inputNumParsed].price}, it could be yours!`)
  } else {
    res.send(`This item is not yet in stock.<br>Check back soon!`);
  };
});



// Exercise 4: Using Query Parameters

const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

app.get('/shoes', (req, res) => {
  const minPriceInput = req.query['min-price'] ? parseInt(req.query['min-price']) : null;
  const maxPriceInput = req.query['max-price'] ? parseInt(req.query['max-price']) : null;
  const typeInput = req.query.type || null;
  const arrayForOutput = [];
  for (i=0;i<shoes.length;i++) {
    let isMatch = true;
    if (typeInput && shoes[i].type !== typeInput) {
      isMatch = false;
    };
    if (minPriceInput !== null && shoes[i].price < minPriceInput) {
      isMatch = false;
    };
    if (maxPriceInput !== null && shoes[i].price > maxPriceInput) {
      isMatch = false;
    };
    if (isMatch) {
      arrayForOutput.push(`${shoes[i].name} ${shoes[i].type}s are $${shoes[i].price}.`);
    }
  };
  if (arrayForOutput.length > 0) {
    res.send(arrayForOutput.join('\n'));
  } else {
    res.send(`There are no shoes of that type or in that price range.`);
  };
});