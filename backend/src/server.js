require("dotenv").config();
const { app } = require("./app");
const PORT=Number(process.env.PORT||5000);
app.listen(PORT,"0.0.0.0",()=>console.log(`Backend listening on port ${PORT}`));
