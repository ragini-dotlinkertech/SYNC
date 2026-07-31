import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  PackageCheck,
  MapPin,
  Clock,
  FileText,
  TestTube2,
  CheckCircle2,
  AlertTriangle,
  Send,
  Upload,
  Download,
  Shield,
  Phone,
} from 'lucide-react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { useOrderStore } from '../../store/orderStore';
import { getStatusBadgeConfig, getPriorityBadgeConfig, formatDateTime } from '../../utils';
import { PatientSummaryModal } from '../../components/dialogs/PatientSummaryModal';
import { toast } from 'sonner';

export const OrderDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { orders, updateOrderStatus } = useOrderStore();

  const [showPatientModal, setShowPatientModal] = useState(false);

  const order = orders.find((o) => o.id === id) || orders[0];
  const statusConfig = getStatusBadgeConfig(order.currentStatus);
  const priorityConfig = getPriorityBadgeConfig(order.priority);

  const handleStatusUpdate = (nextStatus: any, note: string) => {
    updateOrderStatus(order.id, nextStatus, note);
    toast.success(`Order ${order.id} status updated to ${nextStatus.replace('_', ' ')}`);
  };

  return (
    <div className="space-y-6">
      {/* Header Back Button & Order ID */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => navigate('/orders')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{order.id}</h1>
              <code className="text-xs px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 font-mono">
                {order.barcodeNumber}
              </code>
              <span className={`px-2.5 py-1 text-xs font-semibold rounded border ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}>
                {statusConfig.label}
              </span>
              <span className={`px-2 py-0.5 text-xs rounded ${priorityConfig.bgClass} ${priorityConfig.textClass}`}>
                {priorityConfig.label}
              </span>
            </div>
            <p className="text-xs text-zinc-500 mt-0.5">
              Assigned Phlebotomy & Laboratory Workflow Record • Facility: {order.requestingFacility}
            </p>
          </div>
        </div>

        {/* Action Buttons depending on status */}
        <div className="flex flex-wrap items-center gap-2">
          {order.currentStatus === 'BOOKED' && (
            <Button
              variant="default"
              size="sm"
              onClick={() => handleStatusUpdate('SAMPLE_COLLECTED', 'Sample collected and logged in phlebotomy tube.')}
            >
              Mark Sample Collected
            </Button>
          )}
          {order.currentStatus === 'SAMPLE_COLLECTED' && (
            <Button
              variant="default"
              size="sm"
              onClick={() => handleStatusUpdate('PROCESSING', 'Tube received at lab intake; barcode verified.')}
            >
              Start Laboratory Analysis
            </Button>
          )}
          {(order.currentStatus === 'PROCESSING' || order.currentStatus === 'VALIDATION_PENDING') && (
            <Button
              variant="success"
              size="sm"
              onClick={() => navigate(`/result-entry/${order.id}`)}
            >
              Enter Structured Results
            </Button>
          )}
          {order.currentStatus === 'VALIDATION_PENDING' && (
            <Button
              variant="default"
              size="sm"
              onClick={() => navigate(`/validation`)}
            >
              Go to Validation
            </Button>
          )}
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Patient, Package, Clinical Notes, Results */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Info Card */}
          <Card
            title="Patient Demographics & Passport"
            action={
              <Button variant="ghost" size="sm" onClick={() => setShowPatientModal(true)}>
                View Health Passport
              </Button>
            }
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-zinc-400 block text-[11px]">Full Name</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{order.patient.fullName}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[11px]">Synk Health ID</span>
                <span className="font-mono text-teal-600 font-semibold">{order.patient.synkId}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[11px]">Ghana Card ID</span>
                <span className="font-mono text-zinc-700 dark:text-zinc-300">{order.patient.ghanaCardId}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[11px]">Age & Gender</span>
                <span className="font-medium text-zinc-800 dark:text-zinc-200">
                  {order.patient.age} yrs • {order.patient.gender}
                </span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[11px]">Contact Phone</span>
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{order.patient.phone}</span>
              </div>
              <div>
                <span className="text-zinc-400 block text-[11px]">Blood Group</span>
                <span className="font-semibold text-rose-600">{order.patient.bloodGroup}</span>
              </div>
            </div>
          </Card>

          {/* Booked Diagnostic Package Card */}
          <Card title="Booked Diagnostic Package & Included Tests">
            <div className="space-y-3">
              <div className="p-3 bg-teal-50/50 dark:bg-teal-950/20 border border-teal-200/80 rounded-xl">
                <h4 className="text-xs font-bold text-teal-900 dark:text-teal-200">{order.package.name}</h4>
                <p className="text-xs text-teal-800 dark:text-teal-300 mt-0.5">{order.package.description}</p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Included Test Panels:</span>
                {order.package.tests.map((t) => (
                  <div key={t.id} className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs flex justify-between items-center">
                    <div>
                      <span className="font-bold text-zinc-900 dark:text-zinc-100">{t.name}</span>
                      <span className="text-[11px] text-zinc-500 block">
                        Category: {t.category} • Container: {t.containerType}
                      </span>
                    </div>
                    <Badge variant="outline">{t.sampleType}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Clinical Requisition & Notes */}
          <Card title="Clinical Notes & Requesting Facility">
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-zinc-400 block text-[11px]">Requesting Physician</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{order.requestingDoctor || 'Dr. Akosua Frimpong'}</span>
                </div>
                <div>
                  <span className="text-zinc-400 block text-[11px]">Facility Center</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{order.requestingFacility}</span>
                </div>
              </div>
              <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-lg border border-zinc-200 dark:border-zinc-700">
                <span className="text-zinc-500 block text-[11px] font-medium">Physician Clinical Remarks:</span>
                <p className="text-zinc-800 dark:text-zinc-200 mt-1 leading-relaxed">{order.clinicalNotes}</p>
              </div>
            </div>
          </Card>

          {/* Existing Results if present */}
          {order.results.length > 0 && (
            <Card title="Recorded Test Results (Read Only)">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700 font-semibold text-zinc-600">
                    <tr>
                      <th className="p-2.5">Parameter</th>
                      <th className="p-2.5">Measured Value</th>
                      <th className="p-2.5">Reference Range</th>
                      <th className="p-2.5">Status Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {order.results.map((r, i) => (
                      <tr key={i}>
                        <td className="p-2.5 font-medium text-zinc-900 dark:text-zinc-100">{r.parameterName}</td>
                        <td className="p-2.5 font-bold">{r.value} {r.unit}</td>
                        <td className="p-2.5 text-zinc-500">{r.referenceRangeText}</td>
                        <td className="p-2.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${r.flag === 'CRITICAL_HIGH' ? 'bg-rose-600 text-white' : 'bg-emerald-100 text-emerald-800'}`}>
                            {r.flag}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>

        {/* Right 1 Column: Sample Collection & Timeline */}
        <div className="space-y-6">
          {/* Collection Details */}
          <Card title="Phlebotomy Collection Details">
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Type:</span>
                <Badge variant="info">{order.collectionType.replace('_', ' ')}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Appointment Time:</span>
                <span className="font-semibold">{order.appointmentTime} ({order.collectionDate})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Assigned Staff:</span>
                <span className="font-semibold text-teal-700">{order.assignedStaff.name}</span>
              </div>
            </div>
          </Card>

          {/* Sample Workflow Status Timeline */}
          <Card title="Sample Workflow Audit History">
            <div className="relative border-l-2 border-zinc-200 dark:border-zinc-700 ml-3 space-y-4 py-1">
              {order.timeline.map((event, idx) => (
                <div key={idx} className="mb-4 ml-4">
                  <div className="absolute -left-1.5 w-3 h-3 rounded-full bg-teal-600 border-2 border-white dark:border-zinc-900" />
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{event.status.replace('_', ' ')}</div>
                  <div className="text-[10px] text-zinc-400">{event.timestamp} • {event.updatedBy} ({event.role})</div>
                  {event.note && <p className="text-[11px] text-zinc-600 dark:text-zinc-300 mt-1 italic">{event.note}</p>}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Patient Health Passport Modal */}
      <PatientSummaryModal
        isOpen={showPatientModal}
        onClose={() => setShowPatientModal(false)}
        patient={order.patient}
      />
    </div>
  );
};
