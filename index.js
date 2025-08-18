require('dotenv').config();

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const users = [];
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
]

const authenticateToken = function (req, res, next) {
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
                return res.status(403).send({ msg: 'invalid token' })
            }

            req.user = user;
            next();
        })
    } catch (error) {
        res.status(500).send({ msg: 'internal server error '});
    }
}

app.get('/', (req, res) => {
    res.status(200).send({ msg: 'welcome to jwt tutorial app' })
})

app.get('/posts', authenticateToken, (req, res) => {
    res.json(posts.filter(post => post.name === req.user))
})

app.post('/signup', async (req, res) => {
    try {
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(req.body.password, salt)
        const user = {
            username: req.body.username,
            password: hashedPassword,
        }
        users.push(user);
        const accessToken = jwt.sign(user.username, process.env.ACCESS_TOKEN_SECRET)
        res.status(201).send({ msg: 'user added', user: user.username, userAccessToken: accessToken });
    } catch (error) {
        console.log('error whille hasing and storing the password: ', error);
        res.status(500).send({ msg: 'error while adding the user' });
    }
})

app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = users.find(user => user.username === username)

        if (user) {
            const validUser = await bcrypt.compare(password, user.password);
            if (validUser) {
                return res.status(200).send({ msg: 'login successful' })
            }
            return res.status(500).send({ msg: 'invalid credentials' });
        }

        res.status(404).send({ msg: 'user not found' });

    } catch (error) {
        console.log('error while authenticating the user', error);
        res.status(500).send({ msg: 'invalid credentials' });
    }
})
app.listen(process.env.PORT, () => {
    console.log(`server listening at http://localhost:${process.env.PORT}`)
})