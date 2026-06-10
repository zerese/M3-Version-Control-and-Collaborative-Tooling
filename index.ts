import { Temporal } from "@js-temporal/polyfill";
import { Student } from "./models/student.model.js";
import { Course, CourseStatus, describeCourse } from "./models/course.model.js";
import { EnrollmentRecord, EnrollmentStatus, describeEnrollment } from "./models/enrollment.model.js";
import { Quiz, LabAssignment, AssessmentItem, calculateGrade } from "./models/assessment.model.js";
import { ApiResponse, renderResponse } from "./models/api-response.model.js";

console.log("========== M2 LAB SESSION 2: UNIONS, GENERICS, AND TEMPORAL ==========");
console.log("");

// ========== EXERCISE 4: Discriminated Unions (Assessment) ==========
console.log("=== EXERCISE 4: Assessment Types (Discriminated Unions) ===");

const quiz: AssessmentItem = {
  id: "QUIZ-001",
  kind: "quiz",
  title: "SQL Basics",
  correctAnswers: 8,
  totalQuestions: 10,
};

const lab: AssessmentItem = {
  id: "LAB-001",
  kind: "lab",
  title: "REST API Project",
  functionalityScore: 85,
  codeQualityScore: 90,
};

console.log(`Quiz "${quiz.title}" Grade: ${calculateGrade(quiz)}%`);
console.log(`Lab "${lab.title}" Grade: ${calculateGrade(lab)}%`);

// This would cause compile error (readonly)
// quiz.id = "QUIZ-999"; // ERROR: Cannot assign to 'id'

console.log("");

// ========== EXERCISE 5: Enrollment Lifecycle ==========
console.log("=== EXERCISE 5: Enrollment Lifecycle (State Machine Union) ===");

const pending: EnrollmentStatus = {
  status: "PENDING",
  requestedAt: Temporal.Now.instant(),
  studentId: "STU-001",
  courseId: "CRS-101",
};

const approved: EnrollmentStatus = {
  status: "APPROVED",
  approvedBy: "Registrar",
  approvedAt: Temporal.Now.instant(),
};

const active: EnrollmentStatus = {
  status: "ACTIVE",
  startDate: Temporal.PlainDate.from("2026-09-01"),
  currentGrade: 85,
};

const completed: EnrollmentStatus = {
  status: "COMPLETED",
  finalGrade: 92,
  completedAt: Temporal.Now.instant(),
};

const dropped: EnrollmentStatus = {
  status: "DROPPED",
  reason: "Student withdrew",
  droppedAt: Temporal.Now.instant(),
};

console.log(describeEnrollment(pending));
console.log(describeEnrollment(approved));
console.log(describeEnrollment(active));
console.log(describeEnrollment(completed));
console.log(describeEnrollment(dropped));
console.log("");

// ========== EXERCISE 5 PART B: Course Lifecycle ==========
console.log("=== EXERCISE 5 PART B: Course Lifecycle ===");

const draftCourse: CourseStatus = {
  status: "DRAFT",
  createdBy: "Instructor",
  createdAt: Temporal.Now.instant(),
};

const activeCourse: CourseStatus = {
  status: "ACTIVE",
  enrolledCount: 28,
  startDate: Temporal.PlainDate.from("2026-09-01"),
};

console.log(describeCourse(draftCourse));
console.log(describeCourse(activeCourse));
console.log("");

// ========== EXERCISE 6: Generic API Response ==========
console.log("=== EXERCISE 6: Reusable API Response (Generics) ===");

const studentRes: ApiResponse<Student> = {
  status: "success",
  data: {
    id: "STU-001",
    name: "Dawit Bekele",
    enrollmentDate: Temporal.Now.instant(),
    gpa: 3.4,
  },
  fetchedAt: Temporal.Now.instant(),
};

console.log(
  renderResponse(studentRes, (s) => `${s.name} GPA: ${s.gpa ?? "N/A"}`)
);

const courseListRes: ApiResponse<Course[]> = {
  status: "success",
  data: [
    {
      id: "CRS-101",
      title: "Web Development Fundamentals",
      capacity: 30,
      startDate: Temporal.PlainDate.from("2026-09-01"),
    },
    {
      id: "CRS-102",
      title: "TypeScript Mastery",
      capacity: 25,
      startDate: Temporal.PlainDate.from("2026-09-01"),
    },
  ],
  fetchedAt: Temporal.Now.instant(),
};

console.log(
  renderResponse(courseListRes, (courses) => courses.map((c) => c.title).join(", "))
);

const loadingRes: ApiResponse<Student> = { status: "loading" };
console.log(renderResponse(loadingRes, () => ""));

const errorRes: ApiResponse<Student> = {
  status: "error",
  message: "Network connection failed",
  statusCode: 500,
};
console.log(renderResponse(errorRes, () => ""));
console.log("");

// ========== EXERCISE 7: Temporal Timestamps ==========
console.log("=== EXERCISE 7: Temporal Timestamps (Dates, Timezones, Durations) ===");

// 1. Record the exact moment an enrollment is approved (UTC)
const approvedAt = Temporal.Now.instant();
console.log(`Approved at (UTC): ${approvedAt.toString()}`);

// 2. Display in local timezone
const addisTime = approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa");
const londonTime = approvedAt.toZonedDateTimeISO("Europe/London");
console.log(`Addis Ababa time: ${addisTime.toPlainTime().toString()}`);
console.log(`London time: ${londonTime.toPlainTime().toString()}`);

// 3. Course start date (date only, no time)
const courseStart = Temporal.PlainDate.from("2026-09-01");
const today = Temporal.Now.plainDateISO();
const daysUntilStart = today.until(courseStart).total({ unit: "days" });
console.log(`${Math.floor(daysUntilStart)} days until course starts`);

// 4. Assignment deadline duration
const deadline = Temporal.PlainDate.from("2026-12-15");
const remaining = today.until(deadline);
console.log(`${Math.floor(remaining.total({ unit: "days" }))} days until assignment is due`);

// 5. Duration between two dates
const startOfSemester = Temporal.PlainDate.from("2026-09-01");
const endOfSemester = Temporal.PlainDate.from("2026-12-15");
const semesterLength = startOfSemester.until(endOfSemester);
console.log(`Semester length: ${semesterLength.total({ unit: "days" })} days`);
console.log("");

// ========== SUMMARY ==========
console.log("========== M2 LAB SESSION 2 COMPLETE ==========");
console.log("✅ Exercise 4: AssessmentItem union with calculateGrade");
console.log("✅ Exercise 5: EnrollmentStatus 5-state lifecycle with exhaustive switch");
console.log("✅ Exercise 5B: CourseStatus with describeCourse (written by you)");
console.log("✅ Exercise 6: Generic ApiResponse<T> with renderResponse");
console.log("✅ Exercise 7: Temporal API (Instant, PlainDate, ZonedDateTime, Duration)");
console.log("✅ No legacy Date objects used anywhere");
console.log("===============================================");