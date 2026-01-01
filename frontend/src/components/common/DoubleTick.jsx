const DoubleTick = ({ seen }) => {
  return (
    <svg className={`w-4 h-4 ${seen ? "text-blue-500" : "text-gray-400"}`} viewBox="0 0 18 15" fill="currentColor">
      <path d="M5.5 11.5L1 7l1.4-1.4 3.1 3.1L12.6 1.6 14 3z"/>
      <path d="M8.5 11.5L4 7l1.4-1.4 3.1 3.1L15.6 1.6 17 3z"/>
    </svg>
  );
};

export default DoubleTick;
