const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/login", require("./routes/login"));
//app.use("/logout", require("./routes/logout"));
app.use("/register", require("./routes/register"));

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
