"use client";

import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 bg-white text-center">
      <div className="max-w-md space-y-6">
        <h1 className="text-9xl font-black tracking-widest text-black">404</h1>
        <div className="bg-amber-200 px-2 text-sm font-semibold rounded rotate-12 inline-block">
          Page Not Found
        </div>
        <div className="space-y-2">
          <p className="text-gray-600 text-sm">
            The page you are looking for does not exist, has been removed, or is currently under construction.
          </p>
        </div>
        <div className="pt-4">
          <Link
            href="/"
            className="inline-block bg-black hover:bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 text-sm"
          >
            Back to Safety
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;