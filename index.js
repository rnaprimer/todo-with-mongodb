const express = require("express");
const { authMiddleware } = require("./middleware");
const jwt = require("jsonwebtoken");
const {todoModel , userModel } = require("./models");
const bcrypt = require("bcrypt");
require("dotenv").config();


const app = express()
app.use(express.json());

// #####################################################################################################################################
// app.post("/signup", async (req, res) => {
//     const username = req.body.username;
//     const password = req.body.password;

//     const existingUser = await userModel.findOne({
//         username: username,
//         password: password
//     });
//     if (existingUser) {
//         res.status(403).json({
//             message: "User with this username already exists"
//         })
//         return 
//     }
   
//     const newUser = await userModel.create({
//         username: username,
//         password: password
//     })
//     res.json({
//         id: newUser._id
//     })
// })

app.post("/signup", async (req, res) => {
    const { username, password } = req.body;

    const existingUser = await userModel.findOne({ username });
    if (existingUser) {
        return res.status(403).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 5);

    const newUser = await userModel.create({
        username,
        password: hashedPassword
    });

    res.json({ id: newUser._id });
});

// #####################################################################################################################################

// app.post("/signin", async (req, res) => {
//     const username = req.body.username;
//     const password = req.body.password;

//     const userExists = await userModel.findOne({
//         username: username,
//         password: password
//     });
//     if (!userExists) {
//         res.status(403).json({
//             message: "Incorrect credentials"
//         })
//     }

//     const token = jwt.sign({
//         userId: userExists.id
//     }, "secret123123");

//     res.json({
//         token
//     })
// })

app.post("/signin", async (req, res) => {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username });
    if (!user) {
        return res.status(403).json({ message: "User not found" });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
        return res.status(403).json({ message: "Incorrect password" });
    }

    const token = jwt.sign(
        { userId: user._id },
    
        "SUPER_SECRET_KEY"
    );

    res.json({ token });
});

// #####################################################################################################################################

//TODO: Finish all the endpoints from here, migrate them from in memory to mongodb
// app.post("/todo", authMiddleware, (req, res) => {
//     const userId = req.userId;
//     const title = req.body.title;
//     const description = req.body.description;

//     TODOS.push({
//         id: CURRENT_TODO_ID++,
//         title: title,
//         description: description,
//         userId: userId
//     })
//     res.json({
//         message: "Todo made"
//     })
// })

app.post("/todo", authMiddleware, async (req, res) => {
    const { title, description } = req.body;

    await todoModel.create({
        title,
        description,
        userId: req.userId
    });

    res.json({ message: "Todo created" });
});


// #####################################################################################################################################


// harkirats id might send a request to delete mark zuckerbergs todo id.
// app.delete("/todo/:todoId", authMiddleware, (req, res) => {
//     const userId = req.userId;
//     const todoId = parseInt(req.params.todoId); /// string

//     const doesUserOwnTodo = TODOS.find(t => t.id === todoId && t.userId === userId);

//     if (doesUserOwnTodo) {
//         TODOS = TODOS.filter(t => t.id === todoId);
//         res.json({
//             message: "Deleted"
//         })
//     } else {
//         res.status(411).json({
//             message: "Either todo doesnt exist or this is not your todo"
//         })
//     }
// })

app.delete("/todo/:id", authMiddleware, async (req, res) => {
    const todoId = req.params.id;

    const deleted = await todoModel.deleteOne({
        _id: todoId,
        userId: req.userId
    });

    if (deleted.deletedCount === 0) {
        return res.status(403).json({
            message: "Not allowed or todo not found"
        });
    }

    res.json({ message: "Deleted" });
});

// #####################################################################################################################################

// app.get("/todos", authMiddleware, (req, res) => {
//     const userId = req.userId;
//     const userTodos = TODOS.filter(t => t.userId === userId);
//     res.json({
//         todos: userTodos
//     })
// })

app.get("/todos", authMiddleware, async (req, res) => {
    const todos = await todoModel.find({
        userId: req.userId
    });

    res.json({ todos });
});



app.listen(process.env.PORT || 3000);