import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Download, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  Shield,
  Baby,
  Heart,
  Hash,
  Lock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { fetchRecordByUniqueId, generateOTP, verifyOTP } from '../../lib/supabase';
import type { RegistrationRecord } from '../../types';

interface CitizenPortalProps {
  defaultTab?: 'verify' | 'download';
}

export const CitizenPortal: React.FC<CitizenPortalProps> = ({ defaultTab = 'verify' }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'verify' | 'download'>(defaultTab);
  
  // Verify state
  const [verifyUniqueId, setVerifyUniqueId] = useState('');
  const [verifyResult, setVerifyResult] = useState<{ isValid: boolean; record?: RegistrationRecord } | null>(null);
  const [verifyLoading, setVerifyLoading] = useState(false);
  
  // Download state
  const [downloadUniqueId, setDownloadUniqueId] = useState('');
  const [downloadRecord, setDownloadRecord] = useState<RegistrationRecord | null>(null);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    if (!verifyUniqueId.trim()) return;
    
    setVerifyLoading(true);
    setVerifyResult(null);
    setError('');
    
    try {
      const { data } = await fetchRecordByUniqueId(verifyUniqueId.trim());
      setVerifyResult({
        isValid: !!data && data.status === 'approved',
        record: data || undefined,
      });
    } catch {
      setVerifyResult({ isValid: false });
    } finally {
      setVerifyLoading(false);
    }
  };

  const handleDownloadLookup = async () => {
    if (!downloadUniqueId.trim()) return;
    
    setDownloadLoading(true);
    setError('');
    
    try {
      const { data } = await fetchRecordByUniqueId(downloadUniqueId.trim());
      
      if (!data) {
        setError('Certificate not found');
        return;
      }
      
      if (data.status !== 'approved') {
        setError('Certificate is not yet approved');
        return;
      }
      
      setDownloadRecord(data);
      
      // Generate and send OTP
      const generatedOtp = await generateOTP(downloadUniqueId.trim());
      setOtpSent(true);
      
      // In demo mode, show the OTP in console
      console.log('OTP for download:', generatedOtp);
    } catch {
      setError('Failed to lookup certificate');
    } finally {
      setDownloadLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp.trim()) return;
    
    setDownloadLoading(true);
    
    try {
      const isValid = await verifyOTP(downloadUniqueId.trim(), otp.trim());
      
      if (isValid) {
        setOtpVerified(true);
      } else {
        setError('Invalid OTP');
      }
    } catch {
      setError('Failed to verify OTP');
    } finally {
      setDownloadLoading(false);
    }
  };

  const handleDownload = () => {
    // Mock download - in production, this would generate a PDF
    const certData = {
      uniqueId: downloadRecord?.unique_id,
      type: downloadRecord?.type,
      name: downloadRecord?.name,
      hash: downloadRecord?.hash,
      approvedAt: downloadRecord?.approved_at,
    };
    
    const blob = new Blob([JSON.stringify(certData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `certificate-${downloadRecord?.unique_id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const resetDownload = () => {
    setDownloadUniqueId('');
    setDownloadRecord(null);
    setOtpSent(false);
    setOtp('');
    setOtpVerified(false);
    setError('');
  };

  return (
    <div className="min-h-screen bg-void-black flex items-center justify-center p-4">
      <div className="node-grid absolute inset-0 opacity-30" />
      <div className="grain-overlay absolute inset-0" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-2xl w-full relative z-10"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
          <h1 className="font-display text-xl text-white">Citizen Portal</h1>
          <div className="w-20" /> {/* Spacer for alignment */}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => {
              setActiveTab('verify');
              setVerifyResult(null);
              setVerifyUniqueId('');
              setError('');
            }}
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              activeTab === 'verify'
                ? 'text-neon-cyan border-b-2 border-neon-cyan'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <Shield className="w-4 h-4 inline mr-2" />
            Verify Certificate
          </button>
          <button
            onClick={() => {
              setActiveTab('download');
              resetDownload();
            }}
            className={`flex-1 py-4 text-center font-medium transition-colors ${
              activeTab === 'download'
                ? 'text-neon-cyan border-b-2 border-neon-cyan'
                : 'text-white/50 hover:text-white'
            }`}
          >
            <Download className="w-4 h-4 inline mr-2" />
            Download Certificate
          </button>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'verify' ? (
              <motion.div
                key="verify"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                    Unique Certificate ID
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={verifyUniqueId}
                      onChange={(e) => setVerifyUniqueId(e.target.value)}
                      placeholder="Enter certificate ID (e.g., 123456-ABC123-XYZ789)"
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50 font-mono text-sm"
                    />
                    <button
                      onClick={handleVerify}
                      disabled={!verifyUniqueId.trim() || verifyLoading}
                      className="px-6 py-3 bg-neon-cyan text-void-black rounded-xl font-medium hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {verifyLoading ? (
                        <div className="w-4 h-4 border-2 border-void-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Search className="w-4 h-4" />
                      )}
                      Verify
                    </button>
                  </div>
                </div>

                {/* Result */}
                {verifyResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 rounded-xl border ${
                      verifyResult.isValid
                        ? 'bg-green-400/10 border-green-400/30'
                        : 'bg-red-400/10 border-red-400/30'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        verifyResult.isValid ? 'bg-green-400/20' : 'bg-red-400/20'
                      }`}>
                        {verifyResult.isValid ? (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-400" />
                        )}
                      </div>
                      <div>
                        <h3 className={`font-display text-lg mb-1 ${
                          verifyResult.isValid ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {verifyResult.isValid ? 'Valid Certificate' : 'Invalid Certificate'}
                        </h3>
                        <p className="text-white/60 text-sm">
                          {verifyResult.isValid
                            ? 'This certificate is authentic and approved by the Civil Registry.'
                            : 'This certificate ID is not found or not yet approved.'}
                        </p>
                        
                        {verifyResult.isValid && verifyResult.record && (
                          <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              {verifyResult.record.type === 'birth' ? (
                                <Baby className="w-4 h-4 text-neon-cyan" />
                              ) : (
                                <Heart className="w-4 h-4 text-neon-blue" />
                              )}
                              <span className="text-white capitalize">{verifyResult.record.type} Registration</span>
                            </div>
                            <p className="text-white font-medium">{verifyResult.record.name}</p>
                            <p className="text-white/50 text-sm font-mono">Hash: {verifyResult.record.hash}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="download"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {!otpVerified ? (
                  <>
                    <div>
                      <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                        Unique Certificate ID
                      </label>
                      <div className="flex gap-3">
                        <input
                          type="text"
                          value={downloadUniqueId}
                          onChange={(e) => setDownloadUniqueId(e.target.value)}
                          placeholder="Enter certificate ID"
                          disabled={otpSent}
                          className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50 font-mono text-sm disabled:opacity-50"
                        />
                        {!otpSent && (
                          <button
                            onClick={handleDownloadLookup}
                            disabled={!downloadUniqueId.trim() || downloadLoading}
                            className="px-6 py-3 bg-neon-cyan text-void-black rounded-xl font-medium hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {downloadLoading ? (
                              <div className="w-4 h-4 border-2 border-void-black border-t-transparent rounded-full animate-spin" />
                            ) : (
                              'Lookup'
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {error && (
                      <div className="p-4 rounded-xl bg-red-400/10 border border-red-400/30 text-red-400 text-sm">
                        {error}
                      </div>
                    )}

                    {otpSent && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div className="p-4 rounded-xl bg-green-400/10 border border-green-400/30">
                          <p className="text-green-400 text-sm">
                            Certificate found! An OTP has been sent to the registered contact.
                          </p>
                          <p className="text-white/50 text-xs mt-1">
                            (Demo mode: Check browser console for OTP)
                          </p>
                        </div>

                        <div>
                          <label className="block font-mono-custom text-xs text-white/50 uppercase tracking-wider mb-2">
                            Enter OTP
                          </label>
                          <div className="flex gap-3">
                            <input
                              type="text"
                              value={otp}
                              onChange={(e) => setOtp(e.target.value)}
                              placeholder="6-digit OTP"
                              maxLength={6}
                              className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-white/30 focus:outline-none focus:border-neon-cyan/50 font-mono text-center text-lg tracking-widest"
                            />
                            <button
                              onClick={handleVerifyOTP}
                              disabled={otp.length !== 6 || downloadLoading}
                              className="px-6 py-3 bg-neon-cyan text-void-black rounded-xl font-medium hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              {downloadLoading ? (
                                <div className="w-4 h-4 border-2 border-void-black border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <Lock className="w-4 h-4" />
                              )}
                              Verify
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={resetDownload}
                          className="text-white/50 hover:text-white text-sm"
                        >
                          Start over
                        </button>
                      </motion.div>
                    )}
                  </>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-400/10 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10 text-green-400" />
                    </div>
                    
                    <div>
                      <h3 className="font-display text-xl text-white mb-2">Certificate Verified</h3>
                      <p className="text-white/60 text-sm">
                        Your certificate is ready for download
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-left space-y-2">
                      <div className="flex items-center gap-2">
                        <Hash className="w-4 h-4 text-neon-cyan" />
                        <span className="text-white font-mono text-sm">{downloadRecord?.unique_id}</span>
                      </div>
                      <p className="text-white">{downloadRecord?.name}</p>
                      <p className="text-white/50 text-sm">{downloadRecord?.type === 'birth' ? 'Birth' : 'Death'} Registration</p>
                    </div>

                    <button
                      onClick={handleDownload}
                      className="w-full py-4 bg-neon-cyan text-void-black rounded-xl font-medium hover:bg-white transition-colors flex items-center justify-center gap-2"
                    >
                      <Download className="w-5 h-5" />
                      Download Certificate
                    </button>

                    <button
                      onClick={resetDownload}
                      className="text-white/50 hover:text-white text-sm"
                    >
                      Download another certificate
                    </button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
