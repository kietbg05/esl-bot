import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { StudentDetail } from "@/components/StudentDetail";
import { getStudent, students } from "@/lib/demo-data";

export function generateStaticParams() {
  return students.map((student) => ({
    studentId: student.id
  }));
}

export default async function StudentDetailPage({
  params
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const student = getStudent(studentId);

  if (!student) {
    notFound();
  }

  return (
    <>
      <AppHeader />
      <StudentDetail student={student} />
    </>
  );
}
