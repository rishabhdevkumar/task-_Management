const dotenv= require("dotenv")
dotenv.config()
const express = require('express');
const app = express();
// const path = require("path");
// console.log(path.join(__dirname,"../uploads"));
app.use(express.json())
const cors= require("cors")
app.use(cors())


const user_router = require("./router/user_router")
app.use("/user", user_router)

const admin_router = require("./router/admin_router")
app.use('/admin', admin_router);

const task_router = require("./router/task_router")
app.use('/task', task_router);

const task_catagory_router = require("./router/task_catagory")
app.use("/task_catagory", task_catagory_router);

const project_router = require("./router/project_router")
app.use("/project", project_router)

const language_router = require("./router/language_routes")
app.use("/language", language_router)

const message_router = require("./router/message_router")
app.use("/message", message_router)

app.listen(process.env.APP_PORT)