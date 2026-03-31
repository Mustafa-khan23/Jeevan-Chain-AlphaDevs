import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Baby,
  Heart,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  X,
  FileText,
  Eye,
} from "lucide-react";
import {
  fetchAllRecords,
  approveRecord,
  rejectRecord,
  fetchRecordTimeline,
} from "../../../lib/supabase";
import type {
  RegistrationRecord,
  StatusTimeline,
  DashboardStats,
} from "../../../types";

// Status Badge Component
const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const styles = {
    pending: "bg-yellow-400/10 text-yellow-400 border-yellow-400/30",
    approved: "bg-green-400/10 text-green-400 border-green-400/30",
    rejected: "bg-red-400/10 text-red-400 border-red-400/30",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium border capitalize ${styles[status as keyof typeof styles] || styles.pending}`}
    >
      {status}
    </span>
  );
};

// Record Detail/Action Modal
const RecordActionModal: React.FC<{
  record: RegistrationRecord;
  onClose: () => void;
  onApprove: (notes: string) => void;
  onReject: (notes: string) => void;
  processing: boolean;
}> = ({ record, onClose, onApprove, onReject, processing }) => {
  const [notes, setNotes] = useState("");
  const [activeTab, setActiveTab] = useState<"details" | "timeline">("details");
  const [timeline, setTimeline] = useState<StatusTimeline[]>([]);
  const [loadingTimeline, setLoadingTimeline] = useState(true);

  useEffect(() => {
    fetchRecordTimeline(record.id).then(({ data }) => {
      setTimeline(data || []);
      setLoadingTimeline(false);
    });
  }, [record.id]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-card w-full max-w-3xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                record.type === "birth" ? "bg-neon-cyan/10" : "bg-neon-blue/10"
              }`}
            >
              {record.type === "birth" ? (
                <Baby className="w-6 h-6 text-neon-cyan" />
              ) : (
                <Heart className="w-6 h-6 text-neon-blue" />
              )}
            </div>
            <div>
              <h3 className="font-display text-xl text-white">{record.name}</h3>
              <p className="text-white/50 text-sm">{record.hospital_name}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Tabs */}
          <div className="flex border-b border-white/5">
            <button
              onClick={() => setActiveTab("details")}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === "details"
                  ? "text-neon-cyan border-b-2 border-neon-cyan"
                  : "text-white/50 hover:text-white"
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setActiveTab("timeline")}
              className={`px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === "timeline"
                  ? "text-neon-cyan border-b-2 border-neon-cyan"
                  : "text-white/50 hover:text-white"
              }`}
            >
              Timeline
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "details" && (
              <div className="space-y-6">
                {/* Basic Info */}
                <div>
                  <h4 className="text-white/70 text-sm font-mono-custom uppercase mb-4">
                    Basic Information
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/40 text-xs mb-1">Name</p>
                      <p className="text-white">{record.name}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs mb-1">Type</p>
                      <p className="text-white capitalize">{record.type}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs mb-1">Aadhaar</p>
                      <p className="text-white font-mono-custom">
                        {record.aadhar}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs mb-1">
                        Parent Aadhaar
                      </p>
                      <p className="text-white font-mono-custom">
                        {record.parent_aadhar}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submission Info */}
                <div>
                  <h4 className="text-white/70 text-sm font-mono-custom uppercase mb-4">
                    Submission Info
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/40 text-xs mb-1">Hospital</p>
                      <p className="text-white">{record.hospital_name}</p>
                    </div>
                    <div>
                      <p className="text-white/40 text-xs mb-1">Submitted</p>
                      <p className="text-white">
                        {new Date(record.created_at).toLocaleDateString()}{" "}
                        {new Date(record.created_at).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Approval Info (if approved/rejected) */}
                {record.status !== "pending" && (
                  <div>
                    <h4 className="text-white/70 text-sm font-mono-custom uppercase mb-4">
                      Approval Info
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {record.unique_id && (
                        <div>
                          <p className="text-white/40 text-xs mb-1">
                            Unique ID
                          </p>
                          <p className="text-white font-mono-custom text-xs break-all">
                            {record.unique_id}
                          </p>
                        </div>
                      )}
                      {record.hash && (
                        <div>
                          <p className="text-white/40 text-xs mb-1">Hash</p>
                          <p className="text-white font-mono-custom text-xs break-all">
                            {record.hash}
                          </p>
                        </div>
                      )}
                      {record.rejection_reason && (
                        <div className="col-span-2">
                          <p className="text-white/40 text-xs mb-1">
                            Rejection Reason
                          </p>
                          <p className="text-white">
                            {record.rejection_reason}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "timeline" && (
              <div>
                {loadingTimeline ? (
                  <div className="flex justify-center py-8">
                    <div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    {timeline.map((item, idx) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-3 h-3 rounded-full bg-neon-cyan mt-2" />
                          {idx < timeline.length - 1 && (
                            <div className="w-0.5 h-12 bg-white/10 my-2" />
                          )}
                        </div>
                        <div className="pb-4">
                          <p className="text-white text-sm capitalize font-medium">
                            {item.stage}
                          </p>
                          <p className="text-white/50 text-xs">
                            {new Date(item.created_at).toLocaleDateString()}{" "}
                            {new Date(item.created_at).toLocaleTimeString()}
                          </p>
                          {item.notes && (
                            <p className="text-white/60 text-sm mt-2">
                              {item.notes}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        {record.status === "pending" && (
          <div className="border-t border-white/5 p-6 bg-black/20">
            <div className="mb-4">
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Notes (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes for approval or rejection..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50 resize-none"
                rows={2}
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => onReject(notes)}
                disabled={processing}
                className="flex-1 px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" />
                Reject
              </button>
              <button
                onClick={() => onApprove(notes)}
                disabled={processing}
                className="flex-1 px-4 py-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Approve
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

// Filter Component
const FilterPanel: React.FC<{
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedType: string;
  onTypeChange: (type: string) => void;
}> = ({ selectedStatus, onStatusChange, selectedType, onTypeChange }) => {
  return (
    <div className="flex flex-wrap gap-3">
      {/* Status Filter */}
      <div className="flex gap-2">
        {["all", "pending", "approved", "rejected"].map((status) => (
          <button
            key={status}
            onClick={() => onStatusChange(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedStatus === status
                ? "bg-neon-cyan text-void-black"
                : "bg-white/5 text-white/60 hover:text-white"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Type Filter */}
      <div className="flex gap-2">
        {["all", "birth", "death"].map((type) => (
          <button
            key={type}
            onClick={() => onTypeChange(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedType === type
                ? "bg-neon-blue text-void-black"
                : "bg-white/5 text-white/60 hover:text-white"
            }`}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
};

// Main Registrar Dashboard
export const RegistrarDashboard: React.FC = () => {
  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<RegistrationRecord[]>(
    [],
  );
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] =
    useState<RegistrationRecord | null>(null);
  const [processing, setProcessing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  // Load records
  const loadRecords = async () => {
    setLoading(true);
    const { data, error } = await fetchAllRecords();
    if (!error && data) {
      setRecords(data);
      filterRecords(data, searchTerm, selectedStatus, selectedType);

      // Calculate stats
      const stats: DashboardStats = {
        total: data.length,
        pending: data.filter((r) => r.status === "pending").length,
        approved: data.filter((r) => r.status === "approved").length,
        rejected: data.filter((r) => r.status === "rejected").length,
      };
      setStats(stats);
    }
    setLoading(false);
  };

  // Filter records
  const filterRecords = (
    data: RegistrationRecord[],
    search: string,
    status: string,
    type: string,
  ) => {
    let filtered = data;

    if (search) {
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(search.toLowerCase()) ||
          r.aadhar.includes(search) ||
          r.hospital_name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (status !== "all") {
      filtered = filtered.filter((r) => r.status === status);
    }

    if (type !== "all") {
      filtered = filtered.filter((r) => r.type === type);
    }

    setFilteredRecords(filtered);
  };

  useEffect(() => {
    loadRecords();
  }, []);

  useEffect(() => {
    filterRecords(records, searchTerm, selectedStatus, selectedType);
  }, [records, searchTerm, selectedStatus, selectedType]);

  // Approve record
  const handleApprove = async (notes: string) => {
    if (!selectedRecord) return;
    setProcessing(true);
    console.log("Approving with notes:", notes);
    const { data, error } = await approveRecord(selectedRecord.id, "Registrar");
    if (!error && data) {
      setRecords(records.map((r) => (r.id === selectedRecord.id ? data : r)));
      setSelectedRecord(null);
    }
    setProcessing(false);
  };

  // Reject record
  const handleReject = async (reason: string) => {
    if (!selectedRecord) return;
    setProcessing(true);
    const { data, error } = await rejectRecord(
      selectedRecord.id,
      "Registrar",
      reason,
    );
    if (!error && data) {
      setRecords(records.map((r) => (r.id === selectedRecord.id ? data : r)));
      setSelectedRecord(null);
    }
    setProcessing(false);
  };

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            label: "Total Records",
            value: stats.total,
            icon: <FileText className="w-5 h-5" />,
            color: "neon-cyan",
          },
          {
            label: "Pending",
            value: stats.pending,
            icon: <Clock className="w-5 h-5" />,
            color: "yellow-400",
          },
          {
            label: "Approved",
            value: stats.approved,
            icon: <CheckCircle className="w-5 h-5" />,
            color: "green-400",
          },
          {
            label: "Rejected",
            value: stats.rejected,
            icon: <XCircle className="w-5 h-5" />,
            color: "red-400",
          },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.02 }}
            className="glass-card p-6 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-white/60 text-sm">{stat.label}</p>
              <div className={`text-${stat.color}`}>{stat.icon}</div>
            </div>
            <p className="font-display text-3xl text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/30" />
            <input
              type="text"
              placeholder="Search by name, Aadhaar, or hospital..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
            />
          </div>
        </div>

        <FilterPanel
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
        />
      </div>

      {/* Records Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-4 px-4 text-white/60 text-sm font-mono-custom">
                Name
              </th>
              <th className="text-left py-4 px-4 text-white/60 text-sm font-mono-custom">
                Type
              </th>
              <th className="text-left py-4 px-4 text-white/60 text-sm font-mono-custom">
                Hospital
              </th>
              <th className="text-left py-4 px-4 text-white/60 text-sm font-mono-custom">
                Status
              </th>
              <th className="text-left py-4 px-4 text-white/60 text-sm font-mono-custom">
                Submitted
              </th>
              <th className="text-left py-4 px-4 text-white/60 text-sm font-mono-custom">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-8">
                  <div className="flex justify-center">
                    <div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin" />
                  </div>
                </td>
              </tr>
            ) : filteredRecords.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-white/50">
                  No records found
                </td>
              </tr>
            ) : (
              filteredRecords.map((record) => (
                <motion.tr
                  key={record.id}
                  whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.02)" }}
                  className="border-b border-white/5 transition-colors"
                >
                  <td className="py-4 px-4 text-white">{record.name}</td>
                  <td className="py-4 px-4 text-white/60 capitalize">
                    {record.type}
                  </td>
                  <td className="py-4 px-4 text-white/60 text-sm">
                    {record.hospital_name}
                  </td>
                  <td className="py-4 px-4">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="py-4 px-4 text-white/60 text-sm">
                    {new Date(record.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors text-sm"
                    >
                      <Eye className="w-4 h-4" />
                      Review
                    </button>
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Record Detail Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <RecordActionModal
            record={selectedRecord}
            onClose={() => setSelectedRecord(null)}
            onApprove={handleApprove}
            onReject={handleReject}
            processing={processing}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
