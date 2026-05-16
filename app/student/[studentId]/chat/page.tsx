import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { StudentChat } from "@/components/StudentChat";
import { getStudent, students } from "@/lib/demo-data";

export function generateStaticParams() {
  return students.map((student) => ({
    studentId: student.id
  }));
}

export default async function StudentChatPage({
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
      <StudentChat student={student} />
    </>
  );
}
