const express = require('express');
const urlRoute = require('./routes/url')
const { connectToMongoDB } = require('./connect')
const URL = require('./models/url')
const path = require("path")
const staticRoute = require('./routes/StaticRouter')

const app = express()
const port = 8000

connectToMongoDB("mongodb+srv://vaghelanikhil246:vaghelanikhil246@cluster0.awqelwz.mongodb.net/?appName=Cluster0")
.then( () => { console.log("MongoDB Connected") });

app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))
app.use(express.json())
app.use(express.urlencoded({ extended: false}))
app.use("/", staticRoute);

app.get('/test', async (req, res) => {
    const allUrls = await URL.find({});
    return res.render("home", { urls: allUrls, })
})

app.use('/url', urlRoute);

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({ shortId }, { $push: { visitHistory: { timestamps: Date.now() } } })

    return res.redirect(entry.redirectURL)
})

app.listen(port, () => {
    console.log("Backend Started")
})

