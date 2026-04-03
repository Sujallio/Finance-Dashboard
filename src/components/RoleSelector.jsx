import React from 'react';
import { useFinance } from '../context/FinanceContext';

export const RoleSelector = () => {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center gap-2">
      <label className="text-sm font-medium">Role:</label>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="input py-1 px-3 text-sm"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};
