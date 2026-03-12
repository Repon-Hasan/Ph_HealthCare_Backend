;
import { auth } from "../../lib/auth";
import { UserStatus } from "../../../generated/prisma/enums";
// import { prisma } from "../../lib/prisma";

interface IRegisterPatientPayload{
    name:string;
    email:string;
    password:string
}

const registerPatient=async(payload:IRegisterPatientPayload)=>{
    const {name,email,password}=payload;
    const data=await auth.api.signUpEmail({
      body:{
        name,
        email,
        password,
        //Set as default values
        // needPasswordChange:false,
        // role:Role.PATIENT
      }
    })
    if(!data.user){
  throw new Error("Failed to register patient")
    }
    //todo create patient Profile in Transaction After Sign Up of Patient in User Table(Model)
    // const patient=await prisma.$transaction(async (tx)=>{
    //     await tx.
    // })

    return data
}

interface ILoginUserPayload{
    email: string;
    password:string
}

const loginUser=async (payload:ILoginUserPayload)=>{
      const {email,password}=payload;
      const data=await auth.api.signInEmail({
        body:{
            email,password
        }
      })  
      if(data.user.status === UserStatus.BLOCKED){
        throw new Error("User is blocked..")
      }
      if(data.user.isDeleted || data.user.status === UserStatus.DELETED){
          throw new Error("User is deleted..")
      }
      return data.user
}

export const AuthService={
    registerPatient,loginUser
}