
const express = require('express');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();

app.use(express.json());

// Frontend connection
app.use(express.static(path.join(__dirname, 'public')));

// Temporary Database
const users = [];

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1500,
        desc: "High quality bass with 20 hours battery life."
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2500,
        desc: "Fitness tracker with heart rate monitor."
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 3200,
        desc: "RGB backlit gaming keyboard."
    },
    {
        id: 4,
        name: "Running Shoes",
        price: 1800,
        desc: "Lightweight and comfortable sports shoes."
    }
];

// 1. SIGNUP API
app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all fields!"
            });
        }

        const existingUser = users.find(
            user => user.email === email
        );

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered!"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        users.push({
            name,
            email,
            password: hashedPassword
        });

        res.json({
            message: "Signup successful!",
            name: name
        });

    } catch (error) {
        res.status(500).json({
            message: "Signup failed!"
        });
    }
});

// 2. LOGIN API
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = users.find(
            user => user.email === email
        );

        if (!user) {
            return res.status(400).json({
                message: "User not found. Please signup!"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Incorrect password!"
            });
        }

        res.json({
            message: "Login successful!",
            name: user.name
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed!"
        });
    }
});

// 3. GET AND SEARCH PRODUCTS API
app.get('/api/products', (req, res) => {

    const search = req.query.search
        ? req.query.search.toLowerCase()
        : "";

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    res.json(filteredProducts);
});

// 4. SERVER START
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});