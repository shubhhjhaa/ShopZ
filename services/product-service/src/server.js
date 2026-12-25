import app from "./app.js";
import { config } from "./config/config.js";
import { ConnectDB } from "./config/db.js";

const port = config.PORT;

ConnectDB();

app.listen(port,()=>{
    console.log(`server is running at port ${port}`);
    
})