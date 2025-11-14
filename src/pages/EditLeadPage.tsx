import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Lead } from "../types";
import { fetchLeads, updateLead } from "../api";
import LeadForm from "../components/LeadForm";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const EditLeadPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const all = await fetchLeads();
        const found = all.find((l) => l.id === Number(id)) || null;
        setLead(found);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function handleUpdate(data: Omit<Lead, "id">) {
    if (!lead) return;
    await updateLead(lead.id, data);
    navigate("/");
  }

  if (loading)
    return (
      <div className="max-w-lg mx-auto py-8 px-4">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  if (!lead)
    return (
      <div className="max-w-lg mx-auto py-8 px-4">
        <div className="text-center py-12">
          <p className="text-slate-600 mb-4">Lead not found.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primaryDark font-medium text-sm"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back to Leads
          </Link>
        </div>
      </div>
    );

  return (
    <div className="max-w-lg mx-auto py-8 px-4">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors text-sm font-medium"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        Back to Leads
      </Link>
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Edit Lead</h1>
      <p className="text-sm text-slate-500 mb-8">
        Update details for{" "}
        <span className="font-semibold text-slate-700">{lead.name}</span>.
      </p>
      <LeadForm
        initialValue={lead}
        onSubmit={handleUpdate}
        submitLabel="Update Lead"
      />
    </div>
  );
};

export default EditLeadPage;