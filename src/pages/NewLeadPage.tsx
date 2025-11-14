import React from "react";
import { useNavigate, Link } from "react-router-dom";
import LeadForm from "../components/LeadForm";
import { createLead } from "../api";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const NewLeadPage: React.FC = () => {
  const navigate = useNavigate();

  async function handleCreateLead(data: any) {
    await createLead(data);
    navigate("/");
  }

  return (
    <div className="max-w-lg mx-auto py-8 px-4">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors text-sm font-medium"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to Leads
      </Link>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Add New Lead</h1>
      <p className="text-sm text-slate-500 mb-8">Create a new lead entry.</p>
      <LeadForm onSubmit={handleCreateLead} submitLabel="Create Lead" />
    </div>
  );
};

export default NewLeadPage;