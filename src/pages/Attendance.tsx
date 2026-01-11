import { useEffect, useState } from "react";
import supabase from "../config/client";

/* ================= TYPES ================= */

type Student = {
  id: number;
  name: string;
  roll_num: number;
  status: "active" | "inactive";
};

/* =============== COMPONENT =============== */

const Attendance = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const getStudents = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("students")
      .select("id, name, roll_num, status");

    if (error) {
      console.error("Error fetching students:", error.message);
    } else {
      setStudents(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    getStudents();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-20 text-gray-500">
        Loading attendance...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white rounded-xl shadow">
      
      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b">
        <h2 className="text-xl font-semibold">Attendance</h2>
        <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
          {students.length} Students
        </span>
      </div>

      {/* Head */}
      <div className="grid grid-cols-2 px-6 py-3 text-sm font-medium text-gray-500">
        <span>STUDENT</span>
        <span className="text-right">STATUS</span>
      </div>

      {/* Rows */}
      {students.map((student) => (
        <div
          key={student.id}
          className="grid grid-cols-2 items-center px-6 py-4 border-t"
        >
          {/* Student Info */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center font-semibold uppercase">
              {student.name.charAt(0)}
            </div>
            <div>
              <p className="font-medium">{student.name}</p>
              <p className="text-xs text-gray-400">
                Roll: {student.roll_num}
              </p>
            </div>
          </div>

          {/* Attendance */}
          <div className="flex justify-end gap-2">
            {student.status === "active" ? (
              <span className="px-4 py-1 rounded bg-green-100 text-green-700 text-sm">
                Present
              </span>
            ) : (
              <span className="px-4 py-1 rounded bg-red-100 text-red-700 text-sm">
                Absent
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Attendance;
