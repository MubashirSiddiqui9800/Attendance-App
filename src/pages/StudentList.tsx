import type { StudentType } from "./Students";
import supabase from "../config/client";

type StudentListProps = {
  students: StudentType[];
  loading: boolean;
  onListChange: () => void;
};

const StudentList = ({ students, loading, onListChange }: StudentListProps) => {
  const deleteStudent = async (id: number) => {
    const confirmDelete = confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("students").delete().eq("id", id);

    if (error) {
      alert("Failed to delete student");
      console.error(error);
    } else {
      alert("Student deleted");
      onListChange();
    }
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        Students List
      </h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : students.length === 0 ? (
        <p className="text-center text-gray-500">No students found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">Roll No</th>
                <th className="p-3">Name</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{student.roll_num}</td>
                  <td className="p-3">{student.name}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        student.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => deleteStudent(student.id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default StudentList;
