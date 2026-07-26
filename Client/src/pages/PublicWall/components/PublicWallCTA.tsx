import { Link } from 'react-router-dom';

export default function PublicWallCTA() {
  return (
    <div className="mt-20 text-center">
      <div className="bg-white rounded-2xl shadow-xl p-12 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Have a story to share?
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          We'd love to hear about your experience! Your feedback helps us
          improve and inspires others.
        </p>
        <Link
          to="/"
          className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-lg"
        >
          Share Your Testimonial
        </Link>
      </div>
    </div>
  );
}
