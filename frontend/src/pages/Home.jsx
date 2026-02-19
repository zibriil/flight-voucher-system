import GenerateForm from '../components/GenerateForm';
import CheckForm from '../components/CheckForm';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-16">
      <div className="w-full max-w-2xl space-y-6">
        <h1 className="text-3xl font-bold text-center">
          Flight Voucher System
        </h1>

        <GenerateForm />
        <CheckForm />
      </div>
    </div>
  );
}
