import { useEffect, useState } from "react";
import supabase from "../config/client";
import StudentForm from "./StudentForm";
import StudentList from "./StudentList";

// Student type
export type StudentType = {
  id: number;
  name: string;
  roll_num: number;
  status: string;
};

const StudentsPage = () => {
  const [students, setStudents] = useState<StudentType[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchStudents = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("roll_num", { ascending: true });

    if (!error) setStudents(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex flex-col md:flex-row gap-6 mt-52">
        <div className="md:w-1/3">
          <StudentForm onStudentAdded={fetchStudents} />
        </div>

        <div className="md:w-2/3">
          <StudentList
            students={students}
            loading={loading}
            onListChange={fetchStudents}
          />
        </div>
      </div>
    </div>
  );
};

export default StudentsPage;
