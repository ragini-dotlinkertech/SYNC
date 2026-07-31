import React from 'react';
import { Modal, Button, Badge } from '@sync-platform/ui';
import { User, Shield, AlertCircle, Pill, Activity, FileText } from 'lucide-react';
import { Patient } from '../../types';

export interface PatientSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  patient: Patient;
}

export const PatientSummaryModal: React.FC<PatientSummaryModalProps> = ({
  isOpen,
  onClose,
  patient,
}) => {
  return (
    <Modal
      open={isOpen}
      onOpenChange={onClose}
      title="Patient Longitudinal Health Summary"
      size="2xl"
      footer={
        <Button variant="outline" size="sm" onClick={onClose}>
          Close Context View
        </Button>
      }
    >
      <div className="flex flex-col gap-5 py-1">
        {/* Header Profile Info */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/60 rounded-xl border border-zinc-200 dark:border-zinc-700 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 flex items-center justify-center font-bold text-lg border border-teal-200 dark:border-teal-800">
              {patient.fullName.charAt(0)}
            </div>
            <div>
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">{patient.fullName}</h3>
              <p className="text-xs text-zinc-500">
                {patient.gender} • {patient.age} yrs • DOB: {patient.dob}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="success" icon={<Shield className="w-3 h-3" />}>
              Synk ID: {patient.synkId}
            </Badge>
            <span className="text-[11px] text-zinc-500">Ghana Card: {patient.ghanaCardId}</span>
          </div>
        </div>

        {/* Demographics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg">
            <span className="text-zinc-400 block text-[11px]">Phone Number</span>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">{patient.phone}</span>
          </div>
          <div className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg">
            <span className="text-zinc-400 block text-[11px]">Region & Location</span>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">{patient.region}, Ghana</span>
          </div>
          <div className="p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg">
            <span className="text-zinc-400 block text-[11px]">Blood Group</span>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">{patient.bloodGroup}</span>
          </div>
        </div>

        {/* Clinical History Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Allergies */}
          <div className="p-3.5 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-2">
            <h4 className="text-xs font-semibold text-rose-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" /> Known Allergies
            </h4>
            {patient.allergies.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {patient.allergies.map((alg, i) => (
                  <Badge key={i} variant="destructive">
                    {alg}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500">No known drug allergies declared.</p>
            )}
          </div>

          {/* Current Medications */}
          <div className="p-3.5 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-2">
            <h4 className="text-xs font-semibold text-teal-700 flex items-center gap-1.5">
              <Pill className="w-4 h-4" /> Active Medications
            </h4>
            {patient.medications.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {patient.medications.map((med, i) => (
                  <Badge key={i} variant="success">
                    {med}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500">No active medications registered.</p>
            )}
          </div>
        </div>

        {/* Existing Medical Conditions */}
        <div className="p-3.5 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-2">
          <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-amber-600" /> Chronic Conditions & Medical History
          </h4>
          <div className="flex flex-wrap gap-2">
            {patient.existingConditions.map((cond, i) => (
              <Badge key={i} variant="warning">
                {cond}
              </Badge>
            ))}
          </div>
        </div>

        {/* Previous Lab History */}
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-zinc-500" />
            <span className="text-zinc-600 dark:text-zinc-300">Total Synk Passport Lab Sessions:</span>
            <span className="font-bold text-zinc-900 dark:text-zinc-100">{patient.previousLabCount} previous records</span>
          </div>
          <span className="text-[11px] text-zinc-500 italic">Read-only context mode</span>
        </div>
      </div>
    </Modal>
  );
};
