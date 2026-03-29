import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  success: boolean;
  branchCode: string;
  engineerName: string;
  visitDate: string;
  systemCount: number;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, success, branchCode, engineerName, visitDate, systemCount }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-[modalIn_0.3s_ease-out]">
        {/* Green top bar */}
        <div className="h-2 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500" />

        <div className="p-8 text-center">
          {/* Icon */}
          <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-200">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">Report Submitted!</h2>
          <p className="text-gray-500 text-sm mb-8">Your PM checklist has been successfully recorded.</p>

          {/* Summary grid */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 mb-8 text-left border border-emerald-100">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">Submission Summary</p>
            <div className="space-y-3">
              {[
                { label: 'Branch Code', value: branchCode || '—' },
                { label: 'Engineer', value: engineerName || '—' },
                { label: 'Visit Date', value: visitDate || '—' },
                { label: 'Systems Audited', value: `${systemCount} unit${systemCount !== 1 ? 's' : ''}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 font-medium">{label}</span>
                  <span className="text-sm font-semibold text-gray-800">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold rounded-xl hover:from-emerald-600 hover:to-green-700 transition-all duration-200 shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
