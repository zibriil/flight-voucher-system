export default function Button({ children, loading, ...props }) {
  return (
    <button
      {...props}
      disabled={loading}
      className={`w-full py-3 rounded-md font-medium transition 
      ${
        loading
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-blue-600 hover:bg-blue-700'
      } text-white`}
    >
      {loading ? 'Processing...' : children}
    </button>
  );
}
