"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { courses } from "../data/courses";

export default function EnrollPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const courseId = searchParams.get("course");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    localStorage.setItem(
      "profile",
      JSON.stringify({
        name,
        email
      })
    );

    if (!courseId) return;

    const enrolled =
      JSON.parse(localStorage.getItem("enrolledCourses") || "[]");

    const courseObj = courses.find(c => c.id === courseId);
    if (!courseObj) return;

    if (!enrolled.find((c: any) => c.id === courseId)) {
      enrolled.push({
        id: courseObj.id,
        link: courseObj.link,
      });

      localStorage.setItem(
        "enrolledCourses",
        JSON.stringify(enrolled)
      );
    }

    alert("Enrollment successful!");

    router.push("/courses");
  };

  return (
    <div className="enroll-page">
      <div className="enroll-card">
        <Link href="/courses" className="back-link">
           Back to courses
        </Link>

        <h2 className="enroll-title">Enroll Now</h2>

        <p className="course-info">
          Course: <strong>{courseId}</strong>
        </p>

        <form onSubmit={handleSubmit} className="enroll-form">
         <div className="form-group">
           <label>Student Name</label>
             <input
              type="text"
              value={name}
              required
              placeholder="Enter your name"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              required
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="enroll-btn">
            Enroll
          </button>
        </form>
      </div>
    </div>
  );
}