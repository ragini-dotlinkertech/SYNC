import React, { useState } from 'react';
import { Modal, Button, LabeledInput as Input } from '@sync-platform/ui';
import { CheckCircle2, ShieldCheck, FileCheck } from 'lucide-react';
import { LabOrder } from '../../types';

export interface ValidationApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: LabOrder;
  onApprove: (comments: string) => void;
}

export const ValidationApprovalModal: React.FC<ValidationApprovalModalProps> = ({
  isOpen,
  onClose,
  order,
  onApprove,
}) => {
  const [comments, setComments] = useState('');
  const [checklist, setChecklist] = useState({
    controlsPassed: true,
    samplesVerified: true,
    deltaCheckOk: true,
    criticalValuesCommunicated: !order.criticalValueFlagged,
  });

  const isChecklistComplete =
    checklist.controlsPassed &&
    checklist.samplesVerified &&
    checklist.deltaCheckOk &&
    checklist.criticalValuesCommunicated;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isChecklistComplete) {
      onApprove(comments);
    }
  };

  return (
    <Modal
      open={isOpen}
      onOpenChange={onClose}
      title="Result Validation & Quality Control Verification"
      size="lg"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="success"
            size="sm"
            leftIcon={<CheckCircle2 className="w-4 h-4" />}
            disabled={!isChecklistComplete}
            onClick={handleSubmit}
          >
            Validate & Publish to Synk Passport
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-1">
        <div className="p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs flex justify-between items-center">
          <div>
            <span className="text-zinc-500">Order ID:</span> <strong className="text-zinc-900 dark:text-zinc-100">{order.id}</strong>
          </div>
          <div>
            <span className="text-zinc-500">Patient:</span> <span className="font-medium text-zinc-800 dark:text-zinc-200">{order.patient.fullName}</span>
          </div>
          <div>
            <span className="text-zinc-500">Tests Count:</span> <span className="font-semibold">{order.results.length} parameters</span>
          </div>
        </div>

        {/* Quality Control Checklist */}
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5 space-y-2 bg-white dark:bg-zinc-900">
          <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-teal-600" /> Pre-Submission Quality Checklist
          </h4>

          <label className="flex items-center gap-2.5 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={checklist.controlsPassed}
              onChange={(e) => setChecklist({ ...checklist, controlsPassed: e.target.checked })}
              className="rounded border-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 text-teal-600 accent-teal-600 focus:ring-teal-500"
            />
            Internal Quality Control (IQC) daily calibration passed for all testing modules.
          </label>

          <label className="flex items-center gap-2.5 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={checklist.samplesVerified}
              onChange={(e) => setChecklist({ ...checklist, samplesVerified: e.target.checked })}
              className="rounded border-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 text-teal-600 accent-teal-600 focus:ring-teal-500"
            />
            Sample ID barcode and container tube integrity verified against patient record.
          </label>

          <label className="flex items-center gap-2.5 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={checklist.deltaCheckOk}
              onChange={(e) => setChecklist({ ...checklist, deltaCheckOk: e.target.checked })}
              className="rounded border-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 text-teal-600 accent-teal-600 focus:ring-teal-500"
            />
            Delta check verified against patient's previous longitudinal baseline results.
          </label>

          {order.criticalValueFlagged && (
            <label className="flex items-center gap-2.5 text-xs text-rose-700 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={checklist.criticalValuesCommunicated}
                onChange={(e) => setChecklist({ ...checklist, criticalValuesCommunicated: e.target.checked })}
                className="rounded border-rose-400 dark:border-rose-700 dark:bg-zinc-800 text-rose-600 accent-rose-600 focus:ring-rose-500"
              />
              Critical value documented and escalated to ordering physician or clinical team.
            </label>
          )}
        </div>

        {/* Validation Comments */}
        <Input
          label="Technologist Validation Notes / Remarks (Optional)"
          placeholder="e.g. Results verified on cobas 6000 analyzer. Sample re-run in duplicate with good precision."
          value={comments}
          onChange={(e) => setComments(e.target.value)}
        />

        <div className="p-3 bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 rounded-lg text-xs text-teal-900 dark:text-teal-200 flex items-center gap-2">
          <FileCheck className="w-4 h-4 text-teal-600 flex-shrink-0" />
          <span>
            Upon validation, an official digital signed PDF report will automatically sync to the patient's Synk Health Passport app.
          </span>
        </div>
      </form>
    </Modal>
  );
};
