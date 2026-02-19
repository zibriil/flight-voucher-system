export default function Card({ children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-5">
      {children}
    </div>
  );
}
