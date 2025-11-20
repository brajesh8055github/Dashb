import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to My App
      </h1>

      <p className="text-gray-600 mb-8 text-center max-w-md">
        A simple MERN authentication and task management application.
      </p>

      <div className="flex gap-4">
        <Link 
          to="/login"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition cursor-pointer" 
        >
          Login
        </Link>

        <Link 
          to="/register"
          className="px-6 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition cursor-pointer"
        >
          Register
        </Link>
      </div>
    </div>
  );
}
