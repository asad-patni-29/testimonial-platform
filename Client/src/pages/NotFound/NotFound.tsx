import { Link } from 'react-router-dom';
import { FiArrowRight, FiHome, FiFileText, FiEye } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <div className="mb-8">
            <h1 className="text-9xl md:text-[140px] font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              404
            </h1>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Oops! Page Not Found
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <p className="text-base text-gray-500 mb-8">
            Let's get you back on track
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <FiHome size={20} />
            Return to Home
            <FiArrowRight size={20} />
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
            Quick Navigation
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              to="/"
              className="group flex flex-col items-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:from-blue-100 hover:to-blue-200 transition-all duration-200 cursor-pointer"
            >
              <div className="p-3 bg-blue-600 text-white rounded-full mb-4 group-hover:scale-110 transition-transform">
                <FiFileText size={24} />
              </div>
              <h4 className="font-semibold text-gray-900 text-center mb-1">
                Add Testimonial
              </h4>
              <p className="text-sm text-gray-600 text-center">
                Share your experience
              </p>
            </Link>

            <Link
              to="/wall"
              className="group flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:from-purple-100 hover:to-purple-200 transition-all duration-200 cursor-pointer"
            >
              <div className="p-3 bg-purple-600 text-white rounded-full mb-4 group-hover:scale-110 transition-transform">
                <FiEye size={24} />
              </div>
              <h4 className="font-semibold text-gray-900 text-center mb-1">
                 Testimonials
              </h4>
              <p className="text-sm text-gray-600 text-center">
                View all testimonials
              </p>
            </Link>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            If you think this is a mistake,{' '}
            <a
              href="/"
              className="text-blue-600 hover:text-blue-700 font-semibold transition"
            >
              contact us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
