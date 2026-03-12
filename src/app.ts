
//First part start
import express,{Application, Request, Response} from "express"

import { IndexRoutes } from "./app/routes";
const app:Application=express()
// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

//CreatedRouter
app.use("/api/v1",IndexRoutes)


// Basic route
app.get('/', async (req: Request, res: Response) => {
  // const specialty= await prisma.specialty.create({
  //       data:{
  //         title:'Cardiology'
  //       }
  // })
  res.status(201).json({
    success:true,
    message:"Api Is Working",
    //data:specialty
  });
});
export default app;
//First part end

