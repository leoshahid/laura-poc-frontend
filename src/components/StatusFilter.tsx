import React from "react";
import { LeadStatus } from "../types";

interface StatusFilterProps {
  value: LeadStatus | "all";
  onChange: (value: LeadStatus | "all") => void;
}

const StatusFilter: React.FC<StatusFilterProps> = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-slate-600">Status:</span>
      <select
        className="border border-slate-300 rounded-lg px-4 py-2 text-sm bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors"
        value={value}
        onChange={(e) => onChange(e.target.value as any)}
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  );
};

export default StatusFilter;