// import Image from "next/image";
// import Link from "next/link";
// import { courses } from "../../data/courses";

// export default async function CourseDetailsPage({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const { id } = await params;

//   const course = courses.find(
//     (c) => c.id.toLowerCase() === id.toLowerCase()
//   );

//   if (!course) {
//     return <h2>Course not found</h2>;
//   }

//   return (
//     <div>
//       <Link href="/courses" style={{ display: "inline-block", marginBottom: 12 }}>
//         ← Back to Courses
//       </Link>

//       <h1>{course.title}</h1>

//       <Image
//         src={course.image}
//         alt={course.title}
//         width={320}
//         height={220}
//       />

//       <p><strong>Description:</strong> {course.description}</p>
//       <p><strong>Duration:</strong> {course.duration}</p>
//       <p><strong>Level:</strong> {course.level}</p>

//       <h3>Syllabus</h3>
//       <ul>
//         {course.syllabus.map((topic, index) => (
//           <li key={index}>{topic}</li>
//         ))}
//       </ul>

//       <div style={{ marginTop: 16 }}>  
//         <Link href={`/enroll?course=${course.id}`} replace>
//           <button className="secondary">Enroll Now</button>
//         </Link>
       
//       </div>
//     </div>
//   );
// }






import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

/* =====================
   API HELPERS
===================== */

async function getCourse(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/courses/${id}`,
    { cache: "no-store" } // SSR
  );

  if (!res.ok) return null;
  return res.json();
}

/* =====================
   DYNAMIC METADATA
===================== */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourse(id);

  if (!course) {
    return {
      title: "Course Not Found",
      description: "Invalid course",
    };
  }

  return {
    title: course.title,
    description: course.description,
  };
}

/* =====================
   PAGE
===================== */

export default async function CourseDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getCourse(id);

  if (!course) notFound();

  return (
    <div style={{ maxWidth: 800 }}>
      <Link href="/courses">← Back to Courses</Link>

      <h1>{course.title}</h1>

      <Image
        src={course.image}
        alt={course.title}
        width={500}
        height={300}
      />

      <p><strong>Description:</strong> {course.description}</p>
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Level:</strong> {course.level}</p>

      <h3>Syllabus</h3>
      <ul>
        {course.syllabus.map((topic: string, i: number) => (
          <li key={i}>{topic}</li>
        ))}
      </ul>

      <Link href={`/enroll?course=${course.id}`}>
        <button>Enroll Now</button>
      </Link>
    </div>
  );
}