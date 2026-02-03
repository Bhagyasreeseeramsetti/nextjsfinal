// // "use client";

// // import { useRouter, useSearchParams } from "next/navigation";
// // import Image from "next/image";
// // import Link from "next/link";

// // export default function CoursesClient({ courses }: { courses: any[] }) {
// //   const router = useRouter();
// //   const searchParams = useSearchParams();

// //   const level = searchParams.get("level"); //shallow routing

// //   const filteredCourses = level
// //     ? courses.filter(
// //         (course) => course.level.toLowerCase() === level.toLowerCase()
// //       )
// //     : courses; //shallow routing

// //   function filterByLevel(level: string) {
// //     router.push(`/courses?level=${level}`);  //imperative routing
// //   }

// //   return (
// //     <>
// //       <div style={{ marginBottom: 20 }}>
// //         <button onClick={() => filterByLevel("beginner")}>Beginner</button>
// //         <button onClick={() => filterByLevel("intermediate")}>
// //           Intermediate
// //         </button>
// //         <button onClick={() => router.push("/courses")}>All</button>
// //       </div>

// //       <div className="grid">
// //         {filteredCourses.map((course) => (
// //           <div key={course.id} className="card">
// //             <Image
// //               src={course.image}
// //               alt={course.title}
// //               width={250}
// //               height={150}
// //             />

// //             <h3>{course.title}</h3>

// //             <Link href={`/courses/${course.id}`}>
// //               <button>View Details</button>
// //             </Link>

// //             <Link href={`/enroll?course=${course.id}`}>
// //               <button>Enroll</button>
// //             </Link>
// //           </div>
// //         ))}
// //       </div>
// //     </>
// //   );
// // }



 
// "use client";

// import { useEffect, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";

// export default function CoursesClient({ courses }: { courses: any[] }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   // 🔹 shallow routing param
//   const level = searchParams.get("level");

//   // 🔹 enrolled courses state
//   const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

//   // 🔹 read enrollment state from localStorage
//   useEffect(() => {
//     const stored =
//       JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
//     setEnrolledCourses(stored);
//   }, []);

//   // 🔹 filter courses based on level (shallow routing)
//   const filteredCourses = level
//     ? courses.filter(
//         (course) =>
//           course.level.toLowerCase() === level.toLowerCase()
//       )
//     : courses;

//   // 🔹 imperative routing for filter buttons
//   function filterByLevel(level: string) {
//     router.push(`/courses?level=${level}`);
//   }

//   return (
//     <>
//       {/* FILTER BUTTONS */}
//       <div style={{ marginBottom: 20 }}>
//         <button onClick={() => filterByLevel("beginner")}>
//           Beginner
//         </button>
//         <button onClick={() => filterByLevel("intermediate")}>
//           Intermediate
//         </button>
//         <button onClick={() => router.push("/courses")}>
//           All
//         </button>
//       </div>

//       {/* COURSES GRID */}
//       <div className="grid">
//         {filteredCourses.map((course) => (
//           <div key={course.id} className="card">
//             <Image
//               src={course.image}
//               alt={course.title}
//               width={250}
//               height={150}
//             />

//             <h3>{course.title}</h3>
//             <p>{course.description}</p>
//             <p>
//               <strong>Level:</strong> {course.level}
//             </p>

//             {/* ACTION BUTTONS */}
//             <div style={{ marginTop: 10 }}>
//               <Link href={`/courses/${course.id}`}>
//                 <button>View Details</button>
//               </Link>

//               {enrolledCourses.includes(course.id) ? (
//                 <button disabled style={{ marginLeft: 8 }}>
//                 Enrolled
//                 </button>
//               ) : (
//                 <Link href={`/enroll?course=${course.id}`}>
//                   <button style={{ marginLeft: 8 }}>
//                     Enroll
//                   </button>
//                 </Link>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function CoursesClient({ courses }: { courses: any[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // shallow routing param
  const level = searchParams.get("level");

  // enrollment state
  //const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [search, setSearch] = useState("");
const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
    setEnrolledCourses(stored);
  }, []);

  function isEnrolled(id: string) {
    return enrolledCourses.some(c => c.id === id);
  }

  function getCourseLink(id: string) {
    return enrolledCourses.find(c => c.id === id)?.link;
  }


  // filter by level (shallow routing)
  const levelFilteredCourses = level
    ? courses.filter(
        (course) =>
          course.level.toLowerCase() === level.toLowerCase()
      )
    : courses;

  // filter by search text
 // 🔹 Normalize search text
const searchText = search.trim().toLowerCase();


// 🔹 Step 2: filter by search text
const filteredCourses = levelFilteredCourses.filter((course) => {
  const title = course.title?.toLowerCase() || "";
  const description = course.description?.toLowerCase() || "";

  return (
    title.includes(searchText) ||
    description.includes(searchText)
  );
});

  // imperative routing
  function filterByLevel(level: string) {
    router.push(`/courses?level=${level}`);
  }

  return (
    <>
      {/* TOP BAR */}
      <div className="courses-topbar">
        {/* LEFT */}
        <div className="topbar-left">
          <h2>Available Courses</h2>
        </div>

        {/* CENTER SEARCH */}
        <div className="topbar-center">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* RIGHT FILTERS */}
        <div className="topbar-right">
          <button onClick={() => filterByLevel("beginner")}>
            Beginner
          </button>
          <button onClick={() => filterByLevel("intermediate")}>
            Intermediate
          </button>
          <button onClick={() => router.push("/courses")}>
            All
          </button>
        </div>
      </div>

      {/* COURSES GRID */}
      <div className="courses-grid">
        {filteredCourses.map((course) => (
          <div key={course.id} className="course-card">
            <Image
              src={course.image}
              alt={course.title}
              width={300}
              height={180}
              className="course-image"
            />

            <h3 className="course-title">{course.title}</h3>
            <p className="course-desc">{course.description}</p>

            <p className="course-meta">
              <strong>Level:</strong> {course.level}
            </p>

            <div className="course-actions">
              <div className="btn-group">
  <Link href={`/courses/${course.id}`}>
    <button className="btn btn-primary">View Details</button>
  </Link>

  {isEnrolled(course.id) ? (
                <a
                  href={getCourseLink(course.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="btn btn-primary">
                    View Course
                  </button>
                </a>
              ) : (
                <Link href={`/enroll?course=${course.id}`}>
                  <button className="enroll-btn">
                    Enroll
                  </button>
                </Link>
              )}
</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}




// "use client";

// import { useEffect, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Image from "next/image";
// import Link from "next/link";

// export default function CoursesClient({ courses }: { courses: any[] }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const level = searchParams.get("level");

//   const [search, setSearch] = useState("");
//   const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);

//   useEffect(() => {
//     const stored =
//       JSON.parse(localStorage.getItem("enrolledCourses") || "[]");
//     setEnrolledCourses(stored);
//   }, []);

//   function isEnrolled(id: string) {
//     return enrolledCourses.some(c => c.id === id);
//   }

//   function getCourseLink(id: string) {
//     return enrolledCourses.find(c => c.id === id)?.link;
//   }

//   const levelFiltered = level
//     ? courses.filter(
//         c => c.level.toLowerCase() === level.toLowerCase()
//       )
//     : courses;

//   const searchText = search.toLowerCase();

//   const filteredCourses = levelFiltered.filter(
//     c =>
//       c.title.toLowerCase().includes(searchText) ||
//       c.description.toLowerCase().includes(searchText)
//   );

//   function filterByLevel(level: string) {
//     router.push(`/courses?level=${level}`);
//   }

//   return (
//     <>
//       <div className="courses-topbar">
//        <div className="topbar-left">
//          <h2>Available Courses</h2>
         
//        <div className="topbar-center">
//           <input
//             type="text"
//             placeholder="Search courses..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//         </div>

//          {/* RIGHT FILTERS */}
//         <div className="topbar-right">
//           <button onClick={() => filterByLevel("beginner")}>
//             Beginner
//           </button>
//           <button onClick={() => filterByLevel("intermediate")}>
//             Intermediate
//           </button>
//           <button onClick={() => router.push("/courses")}>
//             All
//           </button>
//         </div>
//       </div>

//       {/* COURSES GRID */}
//       <div className="courses-grid">
//         {filteredCourses.map(course => (
//           <div key={course.id} className="course-card">
//             <Image
//               src={course.image}
//               alt={course.title}
//               width={250}
//               height={150}
//             />

//             <h3 className="course-title">{course.title}</h3>
//             <p className="course-desc">{course.description}</p>

//             <p className="course-meta">
//               <strong>Level:</strong> {course.level}
//             </p>

//             <div className="course-actions">
//               <div className="btn-group">
//               <Link href={`/courses/${course.id}`}>
//                 <button className="btn btn-primary">
//                   View Details
//                 </button>
//               </Link>

//               {isEnrolled(course.id) ? (
//                 <a
//                   href={getCourseLink(course.id)}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <button className="btn btn-primary">
//                     View Course
//                   </button>
//                 </a>
//               ) : (
//                 <Link href={`/enroll?course=${course.id}`}>
//                   <button className="enroll-btn">
//                     Enroll
//                   </button>
//                 </Link>
//               )}
//             </div>
//           </div>
//       </div>
//         ))}
//         </div>
//     </>
//   );
// }
