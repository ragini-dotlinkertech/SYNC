import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileCheck2, ShieldCheck, AlertOctagon, CheckCircle2, ArrowRight, FileText, Eye } from 'lucide-react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { useOrderStore } from '../../store/orderStore';
import { ValidationApprovalModal } from '../../components/dialogs/ValidationApprovalModal';
import { CriticalValueModal } from '../../components/dialogs/CriticalValueModal';
import { toast } from 'sonner';

export const ResultValidationPage: React.FC = () => {
  const navigate = useNavigate();
  const { orders, validateOrderResults } = useOrderStore();

  const pendingValidationOrders = orders.filter((o) => o.currentStatus === 'VALIDATION_PENDING');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showCriticalModal, setShowCriticalModal] = useState<any>(null);

  const handleApprove = (comments: string) => {
    if (selectedOrder) {
      validateOrderResults(selectedOrder.id, 'Emanuel Osei-Bonsu, MLS', comments);
      toast.success(`Validated & published report for Order ${selectedOrder.id}`);
      setSelectedOrder(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Result Validation & Verification</h1>
          <p className="text-xs text-zinc-500">
            Senior Technologist Quality Control checklist and digital sign-off before releasing to Synk Health Passport.
          </p>
        </div>
        <Badge variant="purple" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
          {pendingValidationOrders.length} Pending Sign-Offs
        </Badge>
      </div>

      {pendingValidationOrders.length === 0 ? (
        <Card className="text-center py-12">
          <CheckCircle2 className="w-12 h-12 text-teal-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">All Laboratory Results Validated</h3>
          <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
            There are no pending results awaiting technologist verification in the current queue.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingValidationOrders.map((ord) => (
            <Card key={ord.id} padding="md" className="hover:border-zinc-300 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{ord.id}</span>
                    <code className="text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 font-mono">
                      {ord.barcodeNumber}
                    </code>
                    {ord.criticalValueFlagged && (
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-rose-600 text-white flex items-center gap-1">
                        <AlertOctagon className="w-3 h-3" /> CRITICAL VALUE FLAGGED
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-zinc-700 dark:text-zinc-300">
                    Patient: <strong>{ord.patient.fullName}</strong> ({ord.patient.gender}, {ord.patient.age}y) • Synk ID:{' '}
                    <code className="text-teal-600">{ord.patient.synkId}</code>
                  </div>

                  <div className="text-xs text-zinc-500">
                    Package: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{ord.package.name}</span> • Requesting:{' '}
                    {ord.requestingFacility}
                  </div>

                  {/* Summary of Entered Parameters */}
                  <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs">
                    <span className="text-zinc-500 block text-[11px] font-semibold mb-1">Measured Parameters Summary:</span>
                    <div className="flex flex-wrap gap-2">
                      {ord.results.map((r, i) => (
                        <span
                          key={i}
                          className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                            r.flag === 'CRITICAL_HIGH' || r.flag === 'CRITICAL_LOW'
                              ? 'bg-rose-100 text-rose-800 font-bold'
                              : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200'
                          }`}
                        >
                          {r.parameterName}: <strong>{r.value} {r.unit}</strong> ({r.flag})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Validation Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 flex-shrink-0">
                  {ord.criticalValueFlagged && (
                    <Button
                      variant="destructive"
                      size="sm"
                      leftIcon={<AlertOctagon className="w-4 h-4" />}
                      onClick={() => setShowCriticalModal(ord)}
                    >
                      Review Critical Alert
                    </Button>
                  )}
                  <Button
                    variant="success"
                    size="sm"
                    leftIcon={<ShieldCheck className="w-4 h-4" />}
                    onClick={() => setSelectedOrder(ord)}
                  >
                    Validate & Sign Off
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Eye className="w-4 h-4" />}
                    onClick={() => navigate(`/order/${ord.id}`)}
                  >
                    Inspect Full Order
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Validation Approval Modal */}
      {selectedOrder && (
        <ValidationApprovalModal
          isOpen={Boolean(selectedOrder)}
          onClose={() => setSelectedOrder(null)}
          order={selectedOrder}
          onApprove={handleApprove}
        />
      )}

      {/* Critical Value Modal */}
      {showCriticalModal && (
        <CriticalValueModal
          isOpen={Boolean(showCriticalModal)}
          onClose={() => setShowCriticalModal(null)}
          order={showCriticalModal}
          onAcknowledgeAndEscalate={() => {
            setShowCriticalModal(null);
            setSelectedOrder(showCriticalModal);
          }}
        />
      )}
    </div>
  );
};
