const express = require("express");
const app = express();
const contactRoute = require("./routes/contactRoutes.js");

app.use(express.json());
app.use('/', contactRoute);

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});