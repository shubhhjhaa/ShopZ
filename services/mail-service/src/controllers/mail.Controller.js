import { AppError } from "../utils/AppError.js";
import { sendMailService } from "../services/mail.service.js";

export async function SendMailController(req,res){
   const {email,subject,from,body} = req.body;
   // email validation
   if(!email || !subject || !from || !body){
    throw new AppError(400,"please fill all the details");
   }
// call email service
   const info = await sendMailService({email,subject,from,body});
   res.status(200).json({
      message:"mail sent successfully",
      messageId: info.messageId
   })
}
