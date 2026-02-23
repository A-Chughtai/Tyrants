const express = require('express');


const PORT = 3000;


const app = express();

app.set('view engine', 'ejs');

app.use(express.static('public'))

app.listen(PORT);

app.get('/',(req, res) => {
    res.render('index');
});

app.get('/about', (req, res) => {
    res.render('about');
});


app.get('/crimes', (req, res) => {
    res.render('crimes');
});

app.get('/profiles', (req, res) => {
    res.render('profiles');
});

app.use((req, res) => {
    res.render('404')
})