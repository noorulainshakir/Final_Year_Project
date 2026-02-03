import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', expense: 4000 },
  { name: 'Feb', expense: 3000 },
  { name: 'Mar', expense: 5000 },
  { name: 'Apr', expense: 4500 },
  { name: 'May', expense: 6000 },
];

const ExpenseChart = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
          <Line type="monotone" dataKey="expense" stroke="#4F46E5" strokeWidth={4} dot={{ r: 6, fill: '#4F46E5' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;