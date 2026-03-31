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
  Hash,
  Building2,
  FileText,
  Filter,
  BarChart3,
  Download,
  Eye,
  AlertCircle,
} from "lucide-react";
import {
  fetchAllRecords,
  approveRecord,
  rejectRecord,
  fetchRecordTimeline,
  fetchDashboardStats,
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
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab("details")}
            className={`flex-1 py-3 text-center font-medium text-sm transition-colors ${
              activeTab === "details"
                ? "text-neon-cyan border-b-2 border-neon-cyan"
                : "text-white/50 hover:text-white"
            }`}
          >
            Details
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`flex-1 py-3 text-center font-medium text-sm transition-colors ${
              activeTab === "timeline"
                ? "text-neon-cyan border-b-2 border-neon-cyan"
                : "text-white/50 hover:text-white"
            }`}
          >
            Timeline
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[50vh] overflow-y-auto">
          {activeTab === "details" ? (
            <div className="space-y-6">
              {/* Status and IDs */}
              <div className="flex items-center gap-4 flex-wrap">
                <StatusBadge status={record.status} />
                {record.unique_id && (
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-neon-cyan" />
                    <span className="text-neon-cyan font-mono text-sm">
                      {record.unique_id}
                    </span>
                  </div>
                )}
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                    Type
                  </p>
                  <p className="text-white capitalize">
                    {record.type} Registration
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                    Parent/Deceased Aadhaar
                  </p>
                  <p className="text-white font-mono">{record.parent_aadhar}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                    Submitted
                  </p>
                  <p className="text-white">
                    {new Date(record.created_at).toLocaleString()}
                  </p>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                    Hospital
                  </p>
                  <p className="text-white">{record.hospital_name}</p>
                </div>
              </div>

              {/* Type-specific details */}
              <div className="border-t border-white/10 pt-4">
                <h4 className="text-white font-medium mb-3">
                  {record.type === "birth" ? "Birth Details" : "Death Details"}
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {record.type === "birth" ? (
                    <>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                          Date of Birth
                        </p>
                        <p className="text-white">
                          {(record.details as any).date_of_birth}
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                          Place
                        </p>
                        <p className="text-white">
                          {(record.details as any).place_of_birth}
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                          Father
                        </p>
                        <p className="text-white">
                          {(record.details as any).father_name || "-"}
                        </p>
                        <p className="text-white/50 text-xs">
                          {(record.details as any).father_aadhar || "-"}
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                          Mother
                        </p>
                        <p className="text-white">
                          {(record.details as any).mother_name || "-"}
                        </p>
                        <p className="text-white/50 text-xs">
                          {(record.details as any).mother_aadhar || "-"}
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                          Date of Death
                        </p>
                        <p className="text-white">
                          {(record.details as any).date_of_death}
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                          Place
                        </p>
                        <p className="text-white">
                          {(record.details as any).place_of_death}
                        </p>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4 col-span-2">
                        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                          Cause of Death
                        </p>
                        <p className="text-white">
                          {(record.details as any).cause_of_death}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Receipt Number */}
              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                  Hospital Receipt Number
                </p>
                <p className="text-white font-mono">
                  {(record.details as any).hospital_receipt_number}
                </p>
              </div>

              {/* Hash */}
              {record.hash && (
                <div className="bg-white/5 rounded-xl p-4">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                    Certificate Hash
                  </p>
                  <p className="text-neon-cyan font-mono text-sm break-all">
                    {record.hash}
                  </p>
                </div>
              )}

              {/* Rejection Reason */}
              {record.status === "rejected" && record.rejection_reason && (
                <div className="bg-red-400/10 border border-red-400/30 rounded-xl p-4">
                  <p className="text-red-400 text-xs uppercase tracking-wider mb-1">
                    Rejection Reason
                  </p>
                  <p className="text-white">{record.rejection_reason}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {loadingTimeline ? (
                <div className="flex items-center gap-2 text-white/50">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-transparent rounded-full animate-spin" />
                  Loading timeline...
                </div>
              ) : timeline.length === 0 ? (
                <p className="text-white/50 text-center py-8">
                  No timeline entries yet
                </p>
              ) : (
                timeline.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-start gap-3 p-3 bg-white/5 rounded-xl"
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-2 ${
                        entry.stage === "approved"
                          ? "bg-green-400"
                          : entry.stage === "rejected"
                            ? "bg-red-400"
                            : "bg-yellow-400"
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-white font-medium capitalize">
                          {entry.stage}
                        </span>
                        <span className="text-white/50 text-sm">
                          {new Date(entry.created_at).toLocaleString()}
                        </span>
                      </div>
                      {entry.notes && (
                        <p className="text-white/50 text-sm mt-1">
                          {entry.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Action Buttons (only for pending records) */}
        {record.status === "pending" && (
          <div className="p-6 border-t border-white/10 space-y-4">
            <div>
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Notes (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50 resize-none"
                placeholder="Add notes about this decision..."
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => onReject(notes)}
                disabled={processing}
                className="flex-1 flex items-center justify-center gap-2 py-3 border border-red-400/30 text-red-400 rounded-xl hover:bg-red-400/10 transition-colors disabled:opacity-50"
              >
                <XCircle className="w-5 h-5" />
                Reject
              </button>
              <button
                onClick={() => onApprove(notes)}
                disabled={processing}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-400 text-void-black rounded-xl hover:bg-green-300 transition-colors disabled:opacity-50"
              >
                {processing ? (
                  <div className="w-5 h-5 border-2 border-void-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <CheckCircle className="w-5 h-5" />
                )}
                Approve & Generate ID
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

// Main Admin Dashboard
export const AdminDashboard: React.FC = () => {
  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    approved: 0,
    pending: 0,
    rejected: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "all" | "pending" | "approved" | "rejected"
  >("all");
  const [selectedRecord, setSelectedRecord] =
    useState<RegistrationRecord | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const { data: recordsData } = await fetchAllRecords();
      const { data: statsData } = await fetchDashboardStats();

      setRecords(recordsData || []);
      if (statsData) setStats(statsData);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (recordId: string, notes: string) => {
    setProcessingId(recordId);
    try {
      const { error } = await approveRecord(
        recordId,
        "Central Registry Authority",
      );
      if (!error) {
        await loadData();
        setSelectedRecord(null);
      }
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (recordId: string, notes: string) => {
    setProcessingId(recordId);
    try {
      const { error } = await rejectRecord(
        recordId,
        "Central Registry Authority",
        notes || "No reason provided",
      );
      if (!error) {
        await loadData();
        setSelectedRecord(null);
      }
    } finally {
      setProcessingId(null);
    }
  };

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.parent_aadhar.includes(searchQuery) ||
      record.unique_id?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.hospital_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === "all" || record.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Analytics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white/50" />
            </div>
            <span className="font-mono-custom text-xs text-white/50 uppercase">
              Total Records
            </span>
          </div>
          <p className="font-display text-3xl text-white">{stats.total}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-400/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <span className="font-mono-custom text-xs text-white/50 uppercase">
              Approved
            </span>
          </div>
          <p className="font-display text-3xl text-green-400">
            {stats.approved}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-400" />
            </div>
            <span className="font-mono-custom text-xs text-white/50 uppercase">
              Pending
            </span>
          </div>
          <p className="font-display text-3xl text-yellow-400">
            {stats.pending}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-red-400/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
            <span className="font-mono-custom text-xs text-white/50 uppercase">
              Rejected
            </span>
          </div>
          <p className="font-display text-3xl text-red-400">{stats.rejected}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, Aadhaar, unique ID, or hospital..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan/50 appearance-none cursor-pointer"
          >
            <option value="all" className="bg-void-dark">
              All Status
            </option>
            <option value="pending" className="bg-void-dark">
              Pending
            </option>
            <option value="approved" className="bg-void-dark">
              Approved
            </option>
            <option value="rejected" className="bg-void-dark">
              Rejected
            </option>
          </select>
        </div>
      </div>

      {/* Records Table */}
      {isLoading ? (
        <div className="glass-card p-12 text-center">
          <div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/50">Loading records...</p>
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <FileText className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <h3 className="font-display text-xl text-white mb-2">
            No records found
          </h3>
          <p className="text-text-secondary">
            {searchQuery || filterStatus !== "all"
              ? "Try adjusting your search or filters"
              : "Records will appear here when hospitals submit registrations"}
          </p>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-white/10">
              <tr>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  Name
                </th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  City
                </th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  Aadhaar
                </th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  Type
                </th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  Hospital
                </th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  Unique ID
                </th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredRecords.map((record, index) => (
                <motion.tr
                  key={record.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          record.type === "birth"
                            ? "bg-neon-cyan/10"
                            : "bg-neon-blue/10"
                        }`}
                      >
                        {record.type === "birth" ? (
                          <Baby className="w-4 h-4 text-neon-cyan" />
                        ) : (
                          <Heart className="w-4 h-4 text-neon-blue" />
                        )}
                      </div>
                      <span className="text-white font-medium">
                        {record.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-white/70 bg-white/5 px-3 py-1 rounded-lg text-sm">
                      {record.city || "-"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-white/70 font-mono text-sm">
                      {record.parent_aadhar}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-white/70 capitalize">
                      {record.type}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-white/70">
                      {record.hospital_name}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="py-4 px-6">
                    {record.unique_id ? (
                      <span className="text-neon-cyan font-mono text-sm">
                        {record.unique_id}
                      </span>
                    ) : (
                      <span className="text-white/30 text-sm">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => setSelectedRecord(record)}
                      className="px-4 py-2 rounded-lg bg-neon-cyan/10 text-neon-cyan hover:bg-neon-cyan/20 transition-colors flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      {record.status === "pending" ? "Review" : "View"}
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Record Action Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <RecordActionModal
            record={selectedRecord}
            onClose={() => setSelectedRecord(null)}
            onApprove={(notes) => handleApprove(selectedRecord.id, notes)}
            onReject={(notes) => handleReject(selectedRecord.id, notes)}
            processing={processingId === selectedRecord.id}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
