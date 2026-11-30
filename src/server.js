const express = require('express');
const path = require('path');

const app = express();

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/users', (req, res) => {
    const users = [{
        id: '123',
        name: 'Shaun',
    }, {
        id: '234',
        name: 'Bob',
    }, {
        id: '345',
        name: 'Sue'
    }];

    res.json(users);
});

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
