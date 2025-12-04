import React from 'react';
import { DollarSign, PieChart } from 'lucide-react';

const CostSplit = () => {
  const expenses = [
    { id: 1, title: 'Hotel Booking', amount: 450, paidBy: 'Sarah', split: 'Equal' },
    { id: 2, title: 'Dinner at Bistro', amount: 80, paidBy: 'Mike', split: 'Equal' },
    { id: 3, title: 'Museum Tickets', amount: 40, paidBy: 'Sarah', split: 'Equal' },
  ];

  return (
    <div className="p-8 w-full max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <DollarSign className="text-green-500" /> Trip Finances
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="stat bg-white shadow rounded-lg">
          <div className="stat-title">Total Trip Cost</div>
          <div className="stat-value text-primary">$570.00</div>
        </div>
        <div className="stat bg-white shadow rounded-lg">
          <div className="stat-title">Your Share</div>
          <div className="stat-value text-secondary">$285.00</div>
        </div>
        <div className="stat bg-white shadow rounded-lg">
          <div className="stat-title">You Owe Mike</div>
          <div className="stat-value text-red-500">$40.00</div>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="table w-full">
          {/* head */}
          <thead className="bg-gray-50">
            <tr>
              <th>Expense</th>
              <th>Paid By</th>
              <th>Amount</th>
              <th>Split</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td className="font-bold">{expense.title}</td>
                <td>
                  <div className="badge badge-ghost">{expense.paidBy}</div>
                </td>
                <td>${expense.amount}</td>
                <td>{expense.split}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <button className="btn btn-circle btn-primary fixed bottom-8 right-8 text-white shadow-lg text-2xl">
        +
      </button>
    </div>
  );
};

export default CostSplit;