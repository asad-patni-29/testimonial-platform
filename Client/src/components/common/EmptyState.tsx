interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick?: () => void;
    href?: string;
  };
  variant?: 'default' | 'large';
}

const EmptyState = ({
  icon = '📭',
  title,
  description,
  action,
  variant = 'default',
}: EmptyStateProps) => {
  const iconSize = variant === 'large' ? 'text-5xl' : 'text-4xl';
  const iconBgSize = variant === 'large' ? 'w-24 h-24' : 'w-20 h-20';
  const titleSize = variant === 'large' ? 'text-2xl' : 'text-xl';
  const padding = variant === 'large' ? 'p-16' : 'p-12';

  return (
    <div className={`bg-white rounded-xl shadow-sm ${padding}`}>
      <div className="text-center space-y-4">
        <div
          className={`inline-flex items-center justify-center ${iconBgSize} bg-gradient-to-br from-blue-50 to-purple-50 rounded-full`}
        >
          <span className={iconSize}>{icon}</span>
        </div>
        <div>
          <h3 className={`${titleSize} font-semibold text-gray-900 mb-2`}>
            {title}
          </h3>
          <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
            {description}
          </p>
        </div>
        {action && (
          <div className="pt-2">
            {action.href ? (
              <a
                href={action.href}
                className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {action.label}
              </a>
            ) : (
              <button
                onClick={action.onClick}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {action.label}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
