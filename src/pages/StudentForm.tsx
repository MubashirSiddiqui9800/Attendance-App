import { useState } from "react";
import supabase from "../config/client";
import type { StudentType } from "./Students"

type StudentFormProps = {
  onStudentAdded: () => void;
};

const StudentForm = ({ onStudentAdded }: StudentFormProps) => {
  const [name, setName] = useState<string>("");
  const [rollNumber, setRollNumber] = useState<number | "">("");
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !rollNumber || !status) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      // Duplicate check
      const { data: existingStudent } = await supabase
        .from("students")
        .select("id")
        .eq("roll_num", rollNumber)
        .maybeSingle();

      if (existingStudent) {
        alert("Roll number already exists");
        setLoading(false);
        return;
      }

      // Insert student
      const { error } = await supabase.from("students").insert([
        {
          name,
          roll_num: rollNumber,
          status,
        },
      ]);

      if (error) {
        console.error(error);
        alert("Failed to add student");
      } else {
        alert("Student added successfully ");
        setName("");
        setRollNumber("");
        setStatus("");
        onStudentAdded();
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
        Student Registration
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Student Name
          </label>
          <input
            type="text"
            required
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Roll Number */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Roll Number
          </label>
          <input
            type="number"
            required
            placeholder="Enter roll number"
            value={rollNumber}
            onChange={(e) => setRollNumber(Number(e.target.value))}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Status
          </label>
          <select
            required
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="" disabled>
              Select status
            </option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 disabled:bg-blue-400 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
        >
          {loading ? "Saving..." : "Add Student"}
        </button>
      </form>
    </div>
  );
};

export default StudentForm;
