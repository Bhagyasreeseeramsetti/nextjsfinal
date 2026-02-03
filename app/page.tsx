//home page -ssg (generated at build time)

import Image from "next/image";
import type { Metadata } from "next";

export const metadata:Metadata={
  title:"Home",
  description:"Welcome to the Learning platform home page"
};

export default function HomePage(){
  return (
    <section>
      <h1>Welcome to Learning platform</h1>
      <p>learning modern technologies with practical courses</p>

      <Image src="/images/onlinecourse.jpg" alt="Learning platform picture" width={600} height={350} priority/>
    </section>
  );
}