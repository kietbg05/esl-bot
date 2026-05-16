import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { WeeklyReport } from "@/components/WeeklyReport";
import { getStudent, getStudentReport, students } from "@/lib/demo-data";

export function generateStaticParams() {
  return students.map((student) => ({
    studentId: student.id
  }));
}

export default async function StudentReportPage({
  params
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const student = getStudent(studentId);
  const report = getStudentReport(studentId);

  if (!student || !report) {
    notFound();
  }

  return (
    <>
      <AppHeader />
      <WeeklyReport student={student} report={report} />
    </>
  );
}
