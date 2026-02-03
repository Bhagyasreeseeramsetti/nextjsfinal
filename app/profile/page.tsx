//  "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// export default function ProfilePage() {
//   const [profile, setProfile] = useState<{ name: string; email: string } | null>(null);
//   const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

//   useEffect(() => {
//     const storedProfile = localStorage.getItem("profile");
//     const storedCourses = localStorage.getItem("enrolledCourses");

//     if (storedProfile) {
//       setProfile(JSON.parse(storedProfile));
//     }

//     if (storedCourses) {
//       setEnrolledCourses(JSON.parse(storedCourses));
//     }
//   }, []);

//   if (!profile) {
//     return <p style={{ textAlign: "center" }}>No profile found. Please enroll in a course.</p>;
//   }

//   return (
//     <div style={{ maxWidth: 700, margin: "40px auto" }}>
//       <h1>My Profile</h1>

//       <p><strong>Name:</strong> {profile.name}</p>
//       <p><strong>Email:</strong> {profile.email}</p>
//       <p><strong>Total Enrolled Courses:</strong> {enrolledCourses.length}</p>

//       <h3>Enrolled Courses</h3>
//       {enrolledCourses.length === 0 ? (
//         <p>No courses enrolled yet.</p>
//       ) : (
//         <ul>
//           {enrolledCourses.map((course) => (
//             <li key={course}>{course}</li>
//           ))}
//         </ul>
//       )}

//       <Link href="/courses">← Back to Courses</Link>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Profile = {
  name: string;
  email: string;
};

type EnrolledCourse = {
  id: string;
  link: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [courses, setCourses] = useState<EnrolledCourse[]>([]);

  useEffect(() => {
    // get profile info
    const storedProfile = localStorage.getItem("profile");
    if (storedProfile) {
      setProfile(JSON.parse(storedProfile));
    }

    // get enrolled courses
    const storedCourses = localStorage.getItem("enrolledCourses");
    if (storedCourses) {
      setCourses(JSON.parse(storedCourses));
    }
  }, []);

  if (!profile) {
    return <p style={{ padding: 20 }}>No profile found. Please enroll in a course.</p>;
  }

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: 20 }}>
       <Link href="/courses" className="back-link">
           Back to courses
        </Link>
      <h1>My Profile</h1>

      <div style={{ marginBottom: 20 }}>
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Courses Enrolled:</strong> {courses.length}</p>
      </div>

      <h2>My Courses</h2>

      {courses.length === 0 ? (
        <p>You have not enrolled in any courses yet.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id} style={{ marginBottom: 12 }}>
              <strong>{course.id}</strong>
              <br />
              <a
                href={course.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#2563eb" }}
              >
                Start Learning
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}