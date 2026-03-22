import { sendMail } from "../../../service/mailService";
const handler = async (req, res) => {

  // res.setHeader("Access-Control-Allow-Origin", "*");
  // res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  // res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  
  try {
    const { method, body } = req;
    switch (method) {
      case "POST": {
        
        const { email, name, message , number , place } = body;
        await sendMail(
          email,
          name,
          message , 
          number ,
          place
        );
        res.status(200).json({
          "status": 200,
          "message": "Success"
        });
        break;
      }
      case "GET": {
        //Do some thing
        res.status(200).send(req.auth_data);
        break;
      }
      default:
        res.setHeader("Allow", ["POST", "GET", "PUT", "DELETE"]);
        res.status(405).end(`Method ${method} Not Allowed`);
        break;
    }
  } catch (err) {
    res.status(400).json({
      error_code: "api_one",
      message: err.message,
    });
  }
};

export default handler;
