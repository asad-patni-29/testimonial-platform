import { FaCheckCircle } from 'react-icons/fa';

interface SubmissionSuccessProps {
    handleSubmitAnother: () => void;
}
const SubmissionSuccess = ({ handleSubmitAnother }: SubmissionSuccessProps) => {
  return (
   <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-12">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full">
              <FaCheckCircle className="text-5xl text-green-600" />
            </div>
            
            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-gray-900">
                Thank You!
              </h2>
              <p className="text-lg text-gray-600">
                Your testimonial has been submitted successfully.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-sm text-blue-800">
                  <strong>Pending Review:</strong> Your testimonial will be reviewed by our team and published on the wall once approved.
                </p>
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <button
                onClick={handleSubmitAnother}
                className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Submit Another Testimonial
              </button>
              
              <div>
                <a
                  href="/wall"
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm hover:underline"
                >
                  View Testimonials →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default SubmissionSuccess
