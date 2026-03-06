const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

let todoList = []; // Temporary storage

app.get('/', (req, res) => {
    res.render('index', { todos: todoList });
});

app.post('/add', (req, res) => {
    const newItem = req.body.todoItem;
    if (newItem) todoList.push(newItem);
    res.redirect('/');
});

app.post('/delete', (req, res) => {
    const index = req.body.index;
    todoList.splice(index, 1);
    res.redirect('/');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));