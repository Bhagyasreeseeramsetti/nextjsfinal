//get all courses....
import { NextResponse } from "next/server";
import {courses} from "@/app/data/courses";

export async function GET(){
    try {
        return NextResponse.json(courses,{status:200});
    }catch(error){
        return NextResponse.json(
            {
                message:"Failed to fetch courses"},
            {status:500}
        );
    }
}