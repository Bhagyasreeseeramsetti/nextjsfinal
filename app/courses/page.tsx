import { courses } from "../data/courses";
import CoursesClient from "./CoursesClient";

async function delay(ms:number){
  return new Promise((resolve)=>
  setTimeout(resolve,ms));
}


export const revalidate = 60; // ✅ ISR

export default async function CoursesPage() {
  await delay(1000);
  return (
    <div>
      <h1>Our Courses</h1>
      <CoursesClient courses={courses} />
    </div>
  );
}