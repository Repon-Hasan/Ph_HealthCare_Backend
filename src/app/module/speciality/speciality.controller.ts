import { Request, Response as ExpressResponse } from "express";
import { specialtyService } from "./speciality.services";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";




const createSpecialty = async (req: Request, res: ExpressResponse) => {
  try {
    const payload = req.body;

    const result = await specialtyService.createSpecialty(payload);

    return res.status(201).json({
      success: true,
      message: "Specialty created successfully",
      data: result
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Specialty was not created",
      error
    });
  }
};


// const getAllSpecialties=async(req:Request,res:Response)=>{
//  try {
//     const result=await specialtyService.getAllSpecialties();
//     return res.status(200).json({
//       success: true,
//       message: "Specialty fetched successfully",
//       data: result
//     });
    
//  } catch (error) {
//     return res.status(404).json({
//       success: false,
//       message: "Specialty was not Found",
//       error
//     });
//  }


// }



const getAllSpecialties=catchAsync(
    async(req:Request,res:ExpressResponse)=>{
       const result=await specialtyService.getAllSpecialties();
    //    res.status(200).json({
    //     success:true,
    //     message:"Specialties fetched success fully",
    //     data:result
    //    }) 
    sendResponse(res,{
        httpStatus:201,
        success:true,
        message:"Specialty fetched successfully",
        data:result
    })
    }
)


const deleteSpecialties=async(req:Request,res:ExpressResponse)=>{
 try {
    const {id}=req.params as {id: string}
    const result=await specialtyService.deleteSpecialties(id);
    return res.status(200).json({
      success: true,
      message: "Specialty deleted successfully",
      data: result
    });
    
 } catch (error) {
    return res.status(404).json({
      success: false,
      message: "Specialty is not deleted Successfully",
      error
    });
 }
}



export const specialtyController={
    createSpecialty,getAllSpecialties,deleteSpecialties
}