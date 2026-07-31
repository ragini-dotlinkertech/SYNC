import React from 'react';
import { Modal, Button } from '@sync-platform/ui';
import { AlertOctagon, PhoneCall, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { LabOrder } from '../../types';

export interface CriticalValueModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: LabOrder;
  onAcknowledgeAndEscalate: () => void;
}

export const CriticalValueModal: React.FC<CriticalValueModalProps> = ({
  isOpen,
  onClose,
  order,
  onAcknowledgeAndEscalate,
}) => {
  const criticalResults = order.results.filter((r) => r.flag === 'CRITICAL_HIGH' || r.flag === 'CRITICAL_LOW');

  return (
    <Modal
      open={isOpen}
      onOpenChange={onClose}
      title="CRITICAL VALUE ALERT — Immediate Escalation Required"
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <span className="text-xs text-rose-700 font-medium flex items-center gap-1">
            <ShieldAlert className="w-4 h-4" /> Ghana AHPC Protocol Standard Active
          </span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Dismiss Warning
            </Button>
            <Button variant="destructive" size="sm" leftIcon={<CheckCircle2 className="w-4 h-4" />} onClick={onAcknowledgeAndEscalate}>
              Acknowledge & Notify Physician
            </Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-4 py-1">
        <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-xl flex items-start gap-3">
          <AlertOctagon className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5 animate-bounce" />
          <div className="text-xs text-rose-900 dark:text-rose-200 space-y-1">
            <p className="font-bold text-sm">Action Threshold Exceeded</p>
            <p>
              The laboratory parameters measured below require immediate physician notification as per Ghana Allied Health Professions Council (AHPC) laboratory reporting safety standards.
            </p>
          </div>
        </div>

        {/* Patient Snapshot */}
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs flex justify-between items-center">
          <div>
            <span className="text-zinc-500">Patient Name:</span>{' '}
            <strong className="text-zinc-900 dark:text-zinc-100">{order.patient.fullName}</strong> ({order.patient.gender}, {order.patient.age} yrs)
          </div>
          <div>
            <span className="text-zinc-500">Synk ID:</span> <code className="font-mono text-teal-600">{order.patient.synkId}</code>
          </div>
        </div>

        {/* Critical Results Table */}
        <div className="border border-rose-200 dark:border-rose-900/60 rounded-lg overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-rose-100/70 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 font-semibold border-b border-rose-200 dark:border-rose-900">
              <tr>
                <th className="p-2.5">Parameter</th>
                <th className="p-2.5">Measured Value</th>
                <th className="p-2.5">Reference Range</th>
                <th className="p-2.5">Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rose-100 dark:divide-rose-900/30">
              {criticalResults.map((r, i) => (
                <tr key={i} className="bg-rose-50/40 dark:bg-rose-950/20 font-medium">
                  <td className="p-2.5 text-zinc-900 dark:text-zinc-100">{r.parameterName}</td>
                  <td className="p-2.5 font-bold text-rose-600">{r.value} {r.unit}</td>
                  <td className="p-2.5 text-zinc-500">{r.referenceRangeText}</td>
                  <td className="p-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-600 text-white">
                      {r.flag}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Contact Facility / Doctor */}
        <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg text-xs space-y-1">
          <div className="flex items-center justify-between text-amber-900 dark:text-amber-200 font-semibold">
            <span>Requesting Doctor: {order.requestingDoctor || 'Dr. Akosua Frimpong'}</span>
            <span className="flex items-center gap-1 text-amber-700">
              <PhoneCall className="w-3.5 h-3.5" /> +233 20 812 4055
            </span>
          </div>
          <p className="text-amber-800 dark:text-amber-300 text-[11px]">
            Facility: {order.requestingFacility || 'Korle-Bu Teaching Hospital Referral'}
          </p>
        </div>
      </div>
    </Modal>
  );
};
