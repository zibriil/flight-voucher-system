import { useState } from 'react';
import { checkVoucher } from '../api/voucherApi';
import Button from './ui/Button';
import Card from './ui/Card';
import toast from 'react-hot-toast';

export default function CheckForm() {
  const [form, setForm] = useState({
    flightNumber: '',
    date: '',
  });

  const [exists, setExists] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setExists(null);

    try {
      const response = await checkVoucher(form);
      const result = response.data?.exists;

      setExists(result);

      if (result) {
        toast.success('Voucher exists');
      } else {
        toast.error('Voucher not found');
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold">Check Voucher</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="input"
          name="flightNumber"
          placeholder="Flight Number"
          onChange={handleChange}
          required
        />
        <input
          className="input"
          type="date"
          name="date"
          onChange={handleChange}
          required
        />

        <Button loading={loading}>Check</Button>
      </form>

      {exists !== null && (
        <div
          className={`px-6 py-3 rounded-lg text-sm ${
            exists ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}
        >
          {exists ? 'Voucher exists ✅' : 'Voucher not found ❌'}
        </div>
      )}
    </Card>
  );
}
