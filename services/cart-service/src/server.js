import app from "./app";
import { config } from "./config/config";
import { ConnectDB } from "./config/db";

const port = config.PORT;

ConnectDB();

app.listen(port,()=>{
      console.log(`cart-service is running at port ${port}`);
      
});
