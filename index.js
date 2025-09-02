require('dotenv').config();

const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const logger = require('./logger');

const posts = [
    {
        name: 'jim',
        postName: 'cypto currency',
    },
    {
        name: 'jim carry',
        postName: 'Global warming',
    },
    {
        name: 'jessy',
        postName: 'Carbon footprint',
    }
];

const authenticateToken = function(req, res, next) {
    try {
        const authHeader = req.header('Authorization');
        const token = authHeader && authHeader.split(' ')[1];

        if (token === null) {
            return res.status(401).send({ msg: 'invalid credentials' });
        }

        // in the error first callback in jwt.verify, we will receive the value that was serialized in jwt.sin as data
        // which is user in this case
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
            if (err) {
                return res.status(403).send({ msg: 'invalid token' });
            }

            req.user = user;
            next();
        });
    } catch (error) {
        logger.error('error while authenticating the token: ', error);
        return res.status(500).send({ msg: 'internal server error ' });
    }
};

app.get('/', (req, res) => {
    logger.info('home route started');
    res.status(200).send({ msg: 'welcome to jwt tutorial app' });
    logger.info('home route ended');
});

app.get('/posts', authenticateToken, (req, res) => {
    logger.info('/posts route started');
    res.json(posts.filter(post => post.name === req.user.username));
    logger.info('/posts route ended');

});


app.listen(process.env.PORT, () => {
    logger.info(`server listening at http://localhost:${process.env.PORT}`);
});