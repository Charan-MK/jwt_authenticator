require('dotenv').config();

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const logger = require('./logger');

const users = [];
let refreshTokens = [];

function generateAccessToken(user) {
    logger.info('generateAccessToken: started');
    let accessToken;
    try {
        accessToken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '30s' });
    } catch (error) {
        accessToken = null;
        logger.error('generateAccessToken: error generating access token: ', error);
    }
    logger.info('generateAccessToken: ended');
    return accessToken;
}

function generateRefreshToken(user) {
    logger.info('generateRefreshToken: started');

    let refreshToken;
    try {
        refreshToken = jwt.sign(user, process.env.REFRESH_TOKEN_SECRET);
        refreshTokens.push(refreshToken);
    } catch (error) {
        logger.error('generateRefreshToken: error generating refresh token: ', error);
    }
    logger.info('generateRefreshToken: ended');
    return refreshToken;
}

app.post('/signup', async(req, res) => {
    try {
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(req.body.password, salt);
        const user = {
            username: req.body.username,
            password: hashedPassword,
        };
        users.push(user);
        const accessToken = generateAccessToken({ username: user.username });
        const refreshToken = generateRefreshToken({ username: user.username });

        res.status(201).send({ user: user.username, userAccessToken: accessToken, refreshToken: refreshToken });
    } catch (error) {
        logger.error('error whille hasing and storing the password: ', error);
        res.status(500).send({ msg: 'error while adding the user' });
    }
});

app.post('/login', async(req, res) => {
    try {
        const { username, password } = req.body;
        const user = users.find(user => user.username === username);

        if (user) {
            const validUser = await bcrypt.compare(password, user.password);
            if (validUser) {
                return res.status(200).send({ accessToken: generateAccessToken({ username }), refreshToken: generateRefreshToken({ username }) });
            }
            return res.status(500).send({ msg: 'invalid credentials' });
        }

        res.status(404).send({ msg: 'user not found' });

    } catch (error) {
        logger.error('error while authenticating the user', error);
        res.status(500).send({ msg: 'invalid credentials' });
    }
});

app.post('/token', async(req, res) => {
    if (!req.body.token) {
        res.status(400).send({ msg: 'Bad Reduest, invalid' });
    }
    try {
        const token = req.body.token;
        if (token === null) {
            return res.status(401).send({ msg: 'unauthorized access' });
        }

        if (!refreshTokens.includes(token)) {
            return res.status(403).send({ msg: 'unauthorized access' });
        }
        jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
            if (err) {
                return res.status(403).send();
            }
            const accessToken = generateAccessToken({ username: user.username });
            return res.status(201).send({ accessToken });
        });
    } catch (error) {
        logger.error('error while generating access token using refresh token: ', error);
        res.status(500).send({ msg: 'internal server error' });
    }
});

app.delete('/logout', (req, res) => {
    if (!req.body.token) {
        res.status(400).send({ msg: 'Bad Reduest, invalid' });
    }
    try {
        const refreshToken = req.body.token;
        refreshTokens = refreshTokens.filter(token => token !== refreshToken);
        res.sendStatus(204);
    } catch (error) {
        logger.error('error: deleting the refresh token', error);
        res.status(500).send();
    }
});

app.listen(process.env.AUTH_SERVER_PORT, () => {
    logger.info(`server listening at http://localhost:${process.env.AUTH_SERVER_PORT}`);
});