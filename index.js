require('dotenv').config();

const express = require('express');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());

const users = [];

app.get('/', (req, res) => {
    res.status(200).send({ msg: 'welcome to jwt tutorial app'})
})

app.get('/posts', (req, res) => {
    res.json([])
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
        res.status(201).send({msg: 'user added'})
    } catch (error) {
        console.log('error whille hasing and storing the password: ', error);
        res.status(500).send({msg: 'error while adding the user'});
    }
})

app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = users.find(user => user.username === username)

        if(user) {
            const validUser = await bcrypt.compare(password, user.password);
            if(validUser){
                return res.status(200).send({ msg: 'login successful'})
            }
            return res.status(500).send({ msg: 'invalid credentials'});
        }

        res.status(404).send({ msg: 'user not found' });

    } catch (error) {
        console.log('error while authenticating the user', error);
        res.status(500).send({ msg: 'invalid credentials'});
    }
})
app.listen(process.env.PORT, () => {
    console.log(`server listening at http://localhost:${process.env.PORT}`)
})