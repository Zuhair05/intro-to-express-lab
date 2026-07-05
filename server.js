const express = require('express');
const morgan = require('morgan');

const app = express();
app.use(morgan('dev'));

app.get('/', function(req, res) {
  res.send('Hello, World!');
});

app.get('/greetings/:name', function(req, res) {
  res.send(`Hello there, ${req.params.name}!`);
});

app.get('/roll/:num', function(req, res) {
    
    const num = (req.params.num);
    if (Number(num)) {
        res.send(`You rolled a ${num}`);
    }else{
        res.send('you must specify a number');
    }
});

app.get('/collectibles/:index', function(req, res) {
    const index = (req.params.index);
    const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
  if (index < 0 || index >= collectibles.length) {
    res.send('This item is not yet in stock. Check back soon!');
  }else{
    res.send(`So, you want the ${collectibles[index].name}? For ${collectibles[index].price}, it can be yours! `);
  }
})

app.get('/shoes', function(req, res) {
    const min = Number(req.query.min);
    const max = Number(req.query.max);
    const type = req.query.type;

    const shoes = [
        { name: "Birkenstocks", price: 50, type: "sandal" },
        { name: "Air Jordans", price: 500, type: "sneaker" },
        { name: "Air Mahomeses", price: 501, type: "sneaker" },
        { name: "Utility Boots", price: 20, type: "boot" },
        { name: "Velcro Sandals", price: 15, type: "sandal" },
        { name: "Jet Boots", price: 1000, type: "boot" },
        { name: "Fifty-Inch Heels", price: 175, type: "heel" }
    ];

    let results = [];

    for (let i = 0; i < shoes.length; i++) {
        if (
            shoes[i].type === type &&
            shoes[i].price >= min &&
            shoes[i].price <= max
        ) {
            results.push(shoes[i]);
        }
    }
       res.send(results);
});

app.listen(3000, () => {
  console.log(' listening on port 3000');
});