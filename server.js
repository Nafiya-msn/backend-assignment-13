const express = require("express");
const mongoose = require("mongoose");
const postRoutes = require("./routes/postRoutes");

const app = express();

// JSON body read cheyyan
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/postDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));

// Routes
app.use("/", postRoutes);

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
