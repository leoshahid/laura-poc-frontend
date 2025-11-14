import React from "react";
import { Lead } from "../types";
import { Link } from "react-router-dom";
import {
  PencilIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  BarsArrowUpIcon,
} from "@heroicons/react/24/outline";

type SortField = "name" | "company" | "email" | "status" | null;
type SortDirection = "asc" | "desc";

interface LeadsTableProps {
  leads: Lead[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
}

const badgeClasses: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  inactive: "bg-rose-50 text-rose-700 border border-rose-200",
};

const LeadsTable: React.FC<LeadsTableProps> = ({
  leads,
  sortField,
  sortDirection,
  onSort,
}) => {
  const SortIcon = ({
    field,
  }: {
    field: "name" | "company" | "email" | "status";
  }) => {
    if (sortField !== field) {
      return <BarsArrowUpIcon className="h-4 w-4 text-slate-400 opacity-100" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUpIcon className="h-4 w-4 text-primary" />
    ) : (
      <ArrowDownIcon className="h-4 w-4 text-primary" />
    );
  };

  const SortableHeader = ({
    field,
    label,
  }: {
    field: "name" | "company" | "email" | "status";
    label: string;
  }) => (
    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
      <button
        onClick={() => onSort(field)}
        className="flex items-center gap-2 hover:text-slate-900 transition-colors group"
      >
        <span>{label}</span>
        <SortIcon field={field} />
      </button>
    </th>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm bg-white">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <SortableHeader field="name" label="Name" />
            <SortableHeader field="company" label="Company" />
            <SortableHeader field="email" label="Email" />
            <SortableHeader field="status" label="Status" />
            <th className="px-6 py-4 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {leads.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-12 text-center">
                <div className="text-slate-400 text-sm">
                  No leads found.{" "}
                  <Link
                    to="/leads/new"
                    className="text-primary hover:text-primaryDark font-medium"
                  >
                    Create your first lead
                  </Link>
                </div>
              </td>
            </tr>
          )}
          {leads.map((lead) => (
            <tr
              key={lead.id}
              className="hover:bg-slate-50/80 transition-colors"
            >
              <td className="px-6 py-4 text-sm font-medium text-slate-900">
                {lead.name}
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                {lead.company || (
                  <span className="text-slate-400 italic">—</span>
                )}
              </td>
              <td className="px-6 py-4 text-sm text-slate-600">
                <a
                  href={`mailto:${lead.email}`}
                  className="text-primary hover:text-primaryDark hover:underline"
                >
                  {lead.email}
                </a>
              </td>
              <td className="px-6 py-4 text-sm">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    badgeClasses[lead.status] || "bg-slate-100 text-slate-600"
                  }`}
                >
                  {lead.status === "active" ? "Active" : "Inactive"}
                </span>
              </td>
              <td className="px-6 py-4 text-right text-sm">
                <Link
                  to={`/leads/${lead.id}/edit`}
                  className="inline-flex items-center gap-1.5 text-primary hover:text-primaryDark font-medium text-sm transition-colors"
                >
                  <PencilIcon className="h-4 w-4" />
                  Edit
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadsTable;
