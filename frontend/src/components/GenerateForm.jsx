import { useState } from 'react';
import { generateVoucher } from '../api/voucherApi';
import Button from './ui/Button';
import Card from './ui/Card';
import toast from 'react-hot-toast';

export default function GenerateForm() {
  const [form, setForm] = useState({
    name: '',
    id: '',
    flightNumber: '',
    date: '',
    aircraft: '',
  });

  const [seats, setSeats] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const options = ['ATR', 'Airbus 320', 'Boeing 737 Max'];

  const handleChange = event => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async event => {
    event.preventDefault();
    setSeats(null);
    setError(null);
    setLoading(true);

    try {
      const response = await generateVoucher(form);

      setSeats(response.data?.seats);

      toast.success('Voucher generated successfully');
    } catch (error) {
      const messageErr =
        error.response?.data?.message || 'Something went wrong';
      toast.error(messageErr);
      setError(messageErr);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h2 className="text-xl font-semibold">Generate Voucher</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="input"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
        />
        <input
          className="input"
          name="id"
          placeholder="Crew ID"
          onChange={handleChange}
          required
        />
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
        <select
          className="input"
          name="aircraft"
          onChange={handleChange}
          value={form.aircraft}
          required
        >
          <option value="">Select Aircraft</option>
          {options.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <Button loading={loading}>Generate</Button>
      </form>

      {seats && (
        <div className="bg-green-50 p-5 rounded-lg">
          <p className="font-medium text-green-700">Assigned Seats:</p>
          <ul className="list-disc list-inside text-sm mt-2">
            {seats?.map(seat => (
              <li key={seat}>{seat}</li>
            ))}
          </ul>
        </div>
      )}

      {error && (
        <div className="bg-red-50 px-6 py-3 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}
    </Card>
  );
}
