export const getInitials = (name: string): string => {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
};

export const getNameGradient = (name: string): string => {
  const colors = [
    'from-blue-500 to-purple-600',
    'from-green-500 to-teal-600',
    'from-yellow-500 to-orange-600',
    'from-pink-500 to-rose-600',
    'from-indigo-500 to-blue-600',
    'from-purple-500 to-pink-600',
    'from-teal-500 to-cyan-600',
    'from-orange-500 to-red-600',
  ];

  const hash = name
    .trim()
    .split('')
    .reduce((acc, char) => { 
      return char.charCodeAt(0) + ((acc << 5) - acc);
    }, 0);

  return colors[Math.abs(hash) % colors.length];
};
