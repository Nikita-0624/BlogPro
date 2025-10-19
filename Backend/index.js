const connectToMongo = require('./db');
const express = require("express");
const cors = require("cors");

connectToMongo();

const app = express();
const port = 5000;

//to use json----->
app.use(express.json());
app.use(cors());

// app.get('/', (req, res) => {
//   res.send('hello world')
// })

app.use('/api/auth', require("./Routes/auth"));
app.use('/api/post', require("./Routes/post"));

app.listen(port, () => {
    console.log(`app listening at port:${port}`);
})