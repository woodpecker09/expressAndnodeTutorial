// expres webserver
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hell o World!');
});


app.listen(process.env.PORT || 3000, () => {
    console.log('Server is listening at port ' + (process.env.PORT || 3000));
});