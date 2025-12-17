const express = require('express');





app.get('/', (req, res) => {
    res.send('Welcome to the Course qr Rating App!');
    });



app.listen(3000, () => {
    console.log('Server is running on port 3000');
    });