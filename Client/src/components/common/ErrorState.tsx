import { FaTimes } from 'react-icons/fa';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  variant?: 'default' | 'large';
}

const ErrorState = ({
  title = 'Something went wrong',
  message,
  onRetry,
  variant = 'default',
}: ErrorStateProps) => {
  const padding = variant === 'large' ? 'p-16' : 'p-12';
  const titleSize = variant === 'large' ? 'text-2xl' : 'text-xl';
  const iconSize = variant === 'large' ? 'w-20 h-20' : 'w-16 h-16';
  const iconTextSize = variant === 'large' ? 'text-4xl' : 'text-3xl';

  return (
    <div className={`bg-white rounded-xl shadow-sm ${padding}`}>
      <div className="text-center space-y-4">
        <div
          className={`inline-flex items-center justify-center ${iconSize} bg-red-100 rounded-full`}
        >
          <FaTimes className={`${iconTextSize} text-red-600`} />
        </div>
        <div>
          <h3 className={`${titleSize} font-semibold text-gray-900 mb-2`}>
            {title}
          </h3>
          <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
            {message}
          </p>
        </div>
        {onRetry && (
          <div className="pt-2">
            <button
              onClick={onRetry}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ErrorState;
