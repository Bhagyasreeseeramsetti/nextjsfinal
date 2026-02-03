import { NextResponse } from "next/server";
import {courses} from "@/app/data/courses";

export async function GET(
    request:Request,
    {params}:{params:Promise<{id:string}>}
){
    const {id}=await params;

    const course=courses.find((c)=>c.id.toLowerCase()===id.toLowerCase());

    if(!course){
        return NextResponse.json(
            {
                message:"Course not found"},
                {status:404}
            
        );
    }
    return NextResponse.json(course);
}