import { Link } from "react-router-dom";
import Logo from "./components/Logo";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Logo size={28} />
          <h1 className="text-3xl font-semibold">TripSync</h1>
        </div>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Plan collaborative trips, assign tasks, and keep everyone in sync.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link className="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2" to="/login">Login</Link>
          <Link className="border border-blue-600 text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950 rounded px-4 py-2" to="/register">Create account</Link>
        </div>
      </div>
    </div>
  );
}