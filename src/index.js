const express = require('express');
const { PORT } = require('./config/serverConfig');

const setUpServer = () => {
    const app = express();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

setUpServer();