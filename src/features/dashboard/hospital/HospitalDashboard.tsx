import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Baby,
  Heart,
  Plus,
  CheckCircle,
  Clock,
  Search,
  X,
  Send,
  Download,
  FileText,
  Hash,
  ChevronDown,
  ChevronUp,
  Filter,
  Building2
} from 'lucide-react';
import { 
  createRecord, 
  fetchRecordsByHospital, 
  fetchRecordTimeline,
  fetchDashboardStats 
} from '../../../lib/supabase';
import type { 
  RegistrationRecord, 
  BirthRecordData, 
  DeathRecordData, 
  StatusTimeline,
  DashboardStats,
  Session
} from '../../../types';

// Get session from localStorage
const getSession = (): Session | null => {
  const stored = localStorage.getItem('jeevanchain_session');
  return stored ? JSON.parse(stored) : null;
};

// Birth Registration Form
const BirthForm: React.FC<{
  onSubmit: (data: BirthRecordData) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}> = ({ onSubmit, onCancel, isSubmitting }) => {
  const [formData, setFormData] = useState<BirthRecordData>({
    child_name: '',
    child_gender: 'male',
    date_of_birth: '',
    place_of_birth: '',
    father_aadhar: '',
    father_name: '',
    mother_aadhar: '',
    mother_name: '',
    hospital_receipt_number: '',
    parent_aadhar: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.child_name.trim()) newErrors.child_name = 'Required';
    if (!formData.date_of_birth) newErrors.date_of_birth = 'Required';
    if (!formData.place_of_birth.trim()) newErrors.place_of_birth = 'Required';
    if (!formData.father_aadhar.match(/^\\d{12}$/)) newErrors.father_aadhar = '12-digit Aadhaar required';
    if (!formData.mother_aadhar.match(/^\\d{12}$/)) newErrors.mother_aadhar = '12-digit Aadhaar required';
    if (!formData.hospital_receipt_number.trim()) newErrors.hospital_receipt_number = 'Required';
    if (!formData.parent_aadhar.match(/^\\d{12}$/)) newErrors.parent_aadhar = '12-digit Aadhaar required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const inputClass = (field: string) => `
    w-full bg-white/5 border rounded-xl py-3 px-4 text-white placeholder-white/30 
    focus:outline-none focus:border-neon-cyan/50 
    ${errors[field] ? 'border-red-400/50' : 'border-white/10'}
  `;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Child Name *
          </label>
          <input
            type="text"
            value={formData.child_name}
            onChange={(e) => setFormData({ ...formData, child_name: e.target.value })}
            className={inputClass('child_name')}
            placeholder="Full name"
          />
          {errors.child_name && <p className="text-red-400 text-xs mt-1">{errors.child_name}</p>}
        </div>
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Gender *
          </label>
          <select
            value={formData.child_gender}
            onChange={(e) => setFormData({ ...formData, child_gender: e.target.value as any })}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan/50 appearance-none cursor-pointer"
          >
            <option value="male" className="bg-void-dark">Male</option>
            <option value="female" className="bg-void-dark">Female</option>
            <option value="other" className="bg-void-dark">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Date of Birth *
          </label>
          <input
            type="date"
            value={formData.date_of_birth}
            onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
            className={inputClass('date_of_birth')}
          />
          {errors.date_of_birth && <p className="text-red-400 text-xs mt-1">{errors.date_of_birth}</p>}
        </div>
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Place of Birth *
          </label>
          <input
            type="text"
            value={formData.place_of_birth}
            onChange={(e) => setFormData({ ...formData, place_of_birth: e.target.value })}
            className={inputClass('place_of_birth')}
            placeholder="Hospital/Location"
          />
          {errors.place_of_birth && <p className="text-red-400 text-xs mt-1">{errors.place_of_birth}</p>}
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <h4 className="text-white font-medium mb-3">Father's Details</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Father's Name
            </label>
            <input
              type="text"
              value={formData.father_name}
              onChange={(e) => setFormData({ ...formData, father_name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Father's Aadhaar (12 digits) *
            </label>
            <input
              type="text"
              maxLength={12}
              value={formData.father_aadhar}
              onChange={(e) => setFormData({ ...formData, father_aadhar: e.target.value.replace(/\\D/g, '') })}
              className={inputClass('father_aadhar')}
              placeholder="123456789012"
            />
            {errors.father_aadhar && <p className="text-red-400 text-xs mt-1">{errors.father_aadhar}</p>}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <h4 className="text-white font-medium mb-3">Mother's Details</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Mother's Name
            </label>
            <input
              type="text"
              value={formData.mother_name}
              onChange={(e) => setFormData({ ...formData, mother_name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Mother's Aadhaar (12 digits) *
            </label>
            <input
              type="text"
              maxLength={12}
              value={formData.mother_aadhar}
              onChange={(e) => setFormData({ ...formData, mother_aadhar: e.target.value.replace(/\\D/g, '') })}
              className={inputClass('mother_aadhar')}
              placeholder="123456789012"
            />
            {errors.mother_aadhar && <p className="text-red-400 text-xs mt-1">{errors.mother_aadhar}</p>}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <h4 className="text-white font-medium mb-3">Registration Details</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Hospital Receipt Number *
            </label>
            <input
              type="text"
              value={formData.hospital_receipt_number}
              onChange={(e) => setFormData({ ...formData, hospital_receipt_number: e.target.value })}
              className={inputClass('hospital_receipt_number')}
              placeholder="Receipt number"
            />
            {errors.hospital_receipt_number && <p className="text-red-400 text-xs mt-1">{errors.hospital_receipt_number}</p>}
          </div>
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Parent Aadhaar (for Unique ID) *
            </label>
            <input
              type="text"
              maxLength={12}
              value={formData.parent_aadhar}
              onChange={(e) => setFormData({ ...formData, parent_aadhar: e.target.value.replace(/\\D/g, '') })}
              className={inputClass('parent_aadhar')}
              placeholder="Primary parent Aadhaar"
            />
            {errors.parent_aadhar && <p className="text-red-400 text-xs mt-1">{errors.parent_aadhar}</p>}
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 border border-white/20 text-white rounded-full font-medium hover:bg-white/5 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-3 bg-neon-cyan text-void-black rounded-full font-medium hover:bg-white transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <div className="w-4 h-4 border-2 border-void-black border-t-transparent rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          Submit Registration
        </button>
      </div>
    </form>
  );
};

// Death Registration Form
const DeathForm: React.FC<{
  onSubmit: (data: DeathRecordData) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}> = ({ onSubmit, onCancel, isSubmitting }) => {
  const [formData, setFormData] = useState<DeathRecordData>({
    deceased_name: '',
    deceased_gender: 'male',
    date_of_death: '',
    place_of_death: '',
    cause_of_death: '',
    relative_1_aadhar: '',
    relative_1_name: '',
    relative_1_relation: '',
    relative_2_aadhar: '',
    relative_2_name: '',
    relative_2_relation: '',
    hospital_receipt_number: '',
    parent_aadhar: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.deceased_name.trim()) newErrors.deceased_name = 'Required';
    if (!formData.date_of_death) newErrors.date_of_death = 'Required';
    if (!formData.place_of_death.trim()) newErrors.place_of_death = 'Required';
    if (!formData.cause_of_death.trim()) newErrors.cause_of_death = 'Required';
    if (!formData.hospital_receipt_number.trim()) newErrors.hospital_receipt_number = 'Required';
    if (!formData.parent_aadhar.match(/^\\d{12}$/)) newErrors.parent_aadhar = '12-digit Aadhaar required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const inputClass = (field: string) => `
    w-full bg-white/5 border rounded-xl py-3 px-4 text-white placeholder-white/30 
    focus:outline-none focus:border-neon-cyan/50 
    ${errors[field] ? 'border-red-400/50' : 'border-white/10'}
  `;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Deceased Name *
          </label>
          <input
            type="text"
            value={formData.deceased_name}
            onChange={(e) => setFormData({ ...formData, deceased_name: e.target.value })}
            className={inputClass('deceased_name')}
            placeholder="Full name"
          />
          {errors.deceased_name && <p className="text-red-400 text-xs mt-1">{errors.deceased_name}</p>}
        </div>
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Gender *
          </label>
          <select
            value={formData.deceased_gender}
            onChange={(e) => setFormData({ ...formData, deceased_gender: e.target.value as any })}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan/50 appearance-none cursor-pointer"
          >
            <option value="male" className="bg-void-dark">Male</option>
            <option value="female" className="bg-void-dark">Female</option>
            <option value="other" className="bg-void-dark">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Date of Death *
          </label>
          <input
            type="date"
            value={formData.date_of_death}
            onChange={(e) => setFormData({ ...formData, date_of_death: e.target.value })}
            className={inputClass('date_of_death')}
          />
          {errors.date_of_death && <p className="text-red-400 text-xs mt-1">{errors.date_of_death}</p>}
        </div>
        <div>
          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
            Place of Death *
          </label>
          <input
            type="text"
            value={formData.place_of_death}
            onChange={(e) => setFormData({ ...formData, place_of_death: e.target.value })}
            className={inputClass('place_of_death')}
            placeholder="Hospital/Location"
          />
          {errors.place_of_death && <p className="text-red-400 text-xs mt-1">{errors.place_of_death}</p>}
        </div>
      </div>

      <div>
        <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
          Cause of Death *
        </label>
        <textarea
          value={formData.cause_of_death}
          onChange={(e) => setFormData({ ...formData, cause_of_death: e.target.value })}
          rows={2}
          className={inputClass('cause_of_death')}
          placeholder="Medical cause of death"
        />
        {errors.cause_of_death && <p className="text-red-400 text-xs mt-1">{errors.cause_of_death}</p>}
      </div>

      <div className="border-t border-white/10 pt-4">
        <h4 className="text-white font-medium mb-3">Verified by Blood Relatives</h4>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Relative 1 Name
              </label>
              <input
                type="text"
                value={formData.relative_1_name}
                onChange={(e) => setFormData({ ...formData, relative_1_name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
                placeholder="Name"
              />
            </div>
            <div>
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Relation
              </label>
              <input
                type="text"
                value={formData.relative_1_relation}
                onChange={(e) => setFormData({ ...formData, relative_1_relation: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
                placeholder="e.g., Son, Daughter"
              />
            </div>
            <div>
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Aadhaar
              </label>
              <input
                type="text"
                maxLength={12}
                value={formData.relative_1_aadhar}
                onChange={(e) => setFormData({ ...formData, relative_1_aadhar: e.target.value.replace(/\\D/g, '') })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
                placeholder="12-digit Aadhaar"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Relative 2 Name
              </label>
              <input
                type="text"
                value={formData.relative_2_name}
                onChange={(e) => setFormData({ ...formData, relative_2_name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
                placeholder="Name"
              />
            </div>
            <div>
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Relation
              </label>
              <input
                type="text"
                value={formData.relative_2_relation}
                onChange={(e) => setFormData({ ...formData, relative_2_relation: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
                placeholder="e.g., Wife, Husband"
              />
            </div>
            <div>
              <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                Aadhaar
              </label>
              <input
                type="text"
                maxLength={12}
                value={formData.relative_2_aadhar}
                onChange={(e) => setFormData({ ...formData, relative_2_aadhar: e.target.value.replace(/\\D/g, '') })}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
                placeholder="12-digit Aadhaar"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <h4 className="text-white font-medium mb-3">Registration Details</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Hospital Receipt Number *
            </label>
            <input
              type="text"
              value={formData.hospital_receipt_number}
              onChange={(e) => setFormData({ ...formData, hospital_receipt_number: e.target.value })}
              className={inputClass('hospital_receipt_number')}
              placeholder="Receipt number"
            />
            {errors.hospital_receipt_number && <p className="text-red-400 text-xs mt-1">{errors.hospital_receipt_number}</p>}
          </div>
          <div>
            <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
              Deceased Aadhaar (for Unique ID) *
            </label>
            <input
              type="text"
              maxLength={12}
              value={formData.parent_aadhar}
              onChange={(e) => setFormData({ ...formData, parent_aadhar: e.target.value.replace(/\\D/g, '') })}
              className={inputClass('parent_aadhar')}
              placeholder="Deceased Aadhaar"
            />
            {errors.parent_aadhar && <p className="text-red-400 text-xs mt-1">{errors.parent_aadhar}</p>}
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 border border-white/20 text-white rounded-full font-medium hover:bg-white/5 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-3 bg-neon-blue text-white rounded-full font-medium hover:bg-neon-blue/80 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          Submit Registration
        </button>
      </div>
    </form>
  );
};

// Status Badge Component
const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const styles = {
    pending: 'bg-yellow-400/10 text-yellow-400 border-yellow-400/30',
    approved: 'bg-green-400/10 text-green-400 border-green-400/30',
    rejected: 'bg-red-400/10 text-red-400 border-red-400/30',
  };
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border capitalize ${styles[status as keyof typeof styles] || styles.pending}`}>
      {status}
    </span>
  );
};

// Record Detail Modal
const RecordDetailModal: React.FC<{
  record: RegistrationRecord;
  onClose: () => void;
}> = ({ record, onClose }) => {
  const [timeline, setTimeline] = useState<StatusTimeline[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecordTimeline(record.id).then(({ data }) => {
      setTimeline(data || []);
      setLoading(false);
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
        className="glass-card w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              record.type === 'birth' ? 'bg-neon-cyan/10' : 'bg-neon-blue/10'
            }`}>
              {record.type === 'birth' ? (
                <Baby className="w-6 h-6 text-neon-cyan" />
              ) : (
                <Heart className="w-6 h-6 text-neon-blue" />
              )}
            </div>
            <div>
              <h3 className="font-display text-xl text-white">{record.name}</h3>
              <p className="text-white/50 text-sm">{record.type === 'birth' ? 'Birth' : 'Death'} Registration</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status and Unique ID */}
          <div className="flex items-center gap-4">
            <StatusBadge status={record.status} />
            {record.unique_id && (
              <div className="flex items-center gap-2 text-sm">
                <Hash className="w-4 h-4 text-neon-cyan" />
                <span className="text-white font-mono">{record.unique_id}</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Type</p>
              <p className="text-white capitalize">{record.type}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Aadhaar</p>
              <p className="text-white font-mono">{record.parent_aadhar}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Submitted</p>
              <p className="text-white">{new Date(record.created_at).toLocaleDateString()}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Status</p>
              <p className="text-white capitalize">{record.status}</p>
            </div>
          </div>

          {record.hash && (
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-1">Certificate Hash</p>
              <p className="text-white font-mono text-sm break-all">{record.hash}</p>
            </div>
          )}

          {/* Timeline */}
          <div className="border-t border-white/10 pt-4">
            <h4 className="text-white font-medium mb-3">Status Timeline</h4>
            {loading ? (
              <div className="flex items-center gap-2 text-white/50">
                <div className="w-4 h-4 border-2 border-white/20 border-t-transparent rounded-full animate-spin" />
                Loading timeline...
              </div>
            ) : (
              <div className="space-y-2">
                {timeline.map((entry) => (
                  <div key={entry.id} className="flex items-center gap-3 text-sm">
                    <div className={`w-2 h-2 rounded-full ${
                      entry.stage === 'approved' ? 'bg-green-400' :
                      entry.stage === 'rejected' ? 'bg-red-400' :
                      'bg-yellow-400'
                    }`} />
                    <span className="text-white/50">{new Date(entry.created_at).toLocaleDateString()}</span>
                    <span className="text-white capitalize">{entry.stage.replace(/_/g, ' ')}</span>
                    {entry.notes && <span className="text-white/30">- {entry.notes}</span>}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Download Button (only if approved) */}
          {record.status === 'approved' && record.unique_id && (
            <div className="border-t border-white/10 pt-4">
              <button
                onClick={() => {
                  const certData = {
                    uniqueId: record.unique_id,
                    type: record.type,
                    name: record.name,
                    hash: record.hash,
                    approvedAt: record.approved_at,
                  };
                  const blob = new Blob([JSON.stringify(certData, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `certificate-${record.unique_id}.json`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="w-full py-3 bg-green-400 text-void-black rounded-xl font-medium hover:bg-green-300 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Certificate
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// Main Hospital Dashboard
export const HospitalDashboard: React.FC = () => {
  const session = getSession();
  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [stats, setStats] = useState<DashboardStats>({ total: 0, approved: 0, pending: 0, rejected: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [showBirthForm, setShowBirthForm] = useState(false);
  const [showDeathForm, setShowDeathForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<RegistrationRecord | null>(null);
  const [expandedRecord, setExpandedRecord] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    if (!session?.hospitalId) return;
    
    setIsLoading(true);
    try {
      const { data: recordsData } = await fetchRecordsByHospital(session.hospitalId, session.hospitalName);
      const { data: statsData } = await fetchDashboardStats(session.hospitalId);
      
      setRecords(recordsData || []);
      if (statsData) setStats(statsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBirthSubmit = async (data: BirthRecordData) => {
    if (!session?.hospitalId || !session?.hospitalName) return;
    
    setIsSubmitting(true);
    try {
      const { error } = await createRecord(
        'birth',
        data.child_name,
        data.parent_aadhar,
        data.parent_aadhar,
        data,
        session.hospitalId,
        session.hospitalName
      );
      
      if (!error) {
        setShowBirthForm(false);
        loadData();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeathSubmit = async (data: DeathRecordData) => {
    if (!session?.hospitalId || !session?.hospitalName) return;
    
    setIsSubmitting(true);
    try {
      const { error } = await createRecord(
        'death',
        data.deceased_name,
        data.parent_aadhar,
        data.parent_aadhar,
        data,
        session.hospitalId,
        session.hospitalName
      );
      
      if (!error) {
        setShowDeathForm(false);
        loadData();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = 
      record.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.parent_aadhar.includes(searchQuery) ||
      record.unique_id?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const toggleExpand = (recordId: string) => {
    setExpandedRecord(expandedRecord === recordId ? null : recordId);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-white/50" />
            <span className="font-mono-custom text-xs text-white/50 uppercase">Total Records</span>
          </div>
          <p className="font-display text-3xl text-white">{stats.total}</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="font-mono-custom text-xs text-white/50 uppercase">Approved</span>
          </div>
          <p className="font-display text-3xl text-green-400">{stats.approved}</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-yellow-400" />
            <span className="font-mono-custom text-xs text-white/50 uppercase">Pending</span>
          </div>
          <p className="font-display text-3xl text-yellow-400">{stats.pending}</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <X className="w-4 h-4 text-red-400" />
            <span className="font-mono-custom text-xs text-white/50 uppercase">Rejected</span>
          </div>
          <p className="font-display text-3xl text-red-400">{stats.rejected}</p>
        </motion.div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => setShowBirthForm(true)}
            className="flex items-center gap-2 px-6 py-3 bg-neon-cyan text-void-black rounded-xl font-medium hover:bg-white transition-colors"
          >
            <Baby className="w-5 h-5" />
            New Birth Registration
          </button>
          <button
            onClick={() => setShowDeathForm(true)}
            className="flex items-center gap-2 px-6 py-3 bg-neon-blue text-white rounded-xl font-medium hover:bg-neon-blue/80 transition-colors"
          >
            <Heart className="w-5 h-5" />
            New Death Registration
          </button>
        </div>
        
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, Aadhaar, or unique ID..."
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-neon-cyan/50 appearance-none cursor-pointer"
          >
            <option value="all" className="bg-void-dark">All Status</option>
            <option value="pending" className="bg-void-dark">Pending</option>
            <option value="approved" className="bg-void-dark">Approved</option>
            <option value="rejected" className="bg-void-dark">Rejected</option>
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
          <h3 className="font-display text-xl text-white mb-2">No records found</h3>
          <p className="text-text-secondary">
            {searchQuery || filterStatus !== 'all' 
              ? 'Try adjusting your search or filters'
              : 'Submit a birth or death registration to get started'}
          </p>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-white/10">
              <tr>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">Name</th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">Aadhaar</th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">Type</th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">Unique ID</th>
                <th className="text-left py-4 px-6 font-mono-custom text-xs text-white/50 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredRecords.map((record, index) => (
                <motion.tr
                  key={record.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        record.type === 'birth' ? 'bg-neon-cyan/10' : 'bg-neon-blue/10'
                      }`}>
                        {record.type === 'birth' ? (
                          <Baby className="w-4 h-4 text-neon-cyan" />
                        ) : (
                          <Heart className="w-4 h-4 text-neon-blue" />
                        )}
                      </div>
                      <span className="text-white font-medium">{record.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-white/70 font-mono text-sm">{record.parent_aadhar}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-white/70 capitalize">{record.type}</span>
                  </td>
                  <td className="py-4 px-6">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="py-4 px-6">
                    {record.unique_id ? (
                      <span className="text-neon-cyan font-mono text-sm">{record.unique_id}</span>
                    ) : (
                      <span className="text-white/30 text-sm">-</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedRecord(record)}
                        className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-sm transition-colors"
                      >
                        View
                      </button>
                      {record.status === 'approved' && record.unique_id && (
                        <button
                          onClick={() => {
                            const certData = {
                              uniqueId: record.unique_id,
                              type: record.type,
                              name: record.name,
                              hash: record.hash,
                              approvedAt: record.approved_at,
                            };
                            const blob = new Blob([JSON.stringify(certData, null, 2)], { type: 'application/json' });
                            const url = URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `certificate-${record.unique_id}.json`;
                            document.body.appendChild(a);
                            a.click();
                            document.body.removeChild(a);
                            URL.revokeObjectURL(url);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-green-400/10 text-green-400 hover:bg-green-400/20 text-sm transition-colors flex items-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          Download
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Birth Form Modal */}
      <AnimatePresence>
        {showBirthForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            onClick={() => setShowBirthForm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-3xl max-h-[90vh] overflow-hidden"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center">
                    <Baby className="w-6 h-6 text-neon-cyan" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl text-white">Birth Registration</h2>
                    <p className="text-white/50 text-sm">Submit new birth record</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowBirthForm(false)}
                  className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <BirthForm
                  onSubmit={handleBirthSubmit}
                  onCancel={() => setShowBirthForm(false)}
                  isSubmitting={isSubmitting}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Death Form Modal */}
      <AnimatePresence>
        {showDeathForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            onClick={() => setShowDeathForm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-3xl max-h-[90vh] overflow-hidden"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-neon-blue" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl text-white">Death Registration</h2>
                    <p className="text-white/50 text-sm">Submit new death record</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowDeathForm(false)}
                  className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6">
                <DeathForm
                  onSubmit={handleDeathSubmit}
                  onCancel={() => setShowDeathForm(false)}
                  isSubmitting={isSubmitting}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Record Detail Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <RecordDetailModal
            record={selectedRecord}
            onClose={() => setSelectedRecord(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
