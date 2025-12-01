import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-4xl font-bold text-center mb-2 text-purple-600">
            Partner Accountability
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Keep each other accountable, earn points, and achieve your goals together
          </p>

          <div className="space-y-4">
            <Link
              href="/auth/login"
              className="block w-full bg-purple-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/auth/signup"
              className="block w-full bg-white border-2 border-purple-600 text-purple-600 text-center py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
