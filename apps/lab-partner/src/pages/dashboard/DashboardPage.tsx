import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  TestTube2,
  Clock,
  AlertOctagon,
  FileCheck2,
  Upload,
  QrCode,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  UserCheck,
  PlusCircle,
} from 'lucide-react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { useOrderStore } from '../../store/orderStore';
import { MOCK_METRICS } from '../../constants/mockData';
import { getStatusBadgeConfig, getPriorityBadgeConfig } from '../../utils';
import { CriticalValueModal } from '../../components/dialogs/CriticalValueModal';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { orders } = useOrderStore();
  const [criticalModalOrder, setCriticalModalOrder] = useState<any>(null);

  // Filter critical and high-priority active cases
  const criticalOrders = orders.filter((o) => o.criticalValueFlagged || o.priority === 'STAT' || o.priority === 'CRITICAL');
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Critical Cases Warning Banner */}
      {MOCK_METRICS.criticalCases > 0 && (
        <div className="p-4 bg-linear-to-r from-rose-50 to-orange-50/60 dark:from-rose-950/40 dark:to-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl flex items-center justify-between gap-4 shadow-sm shadow-rose-900/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-rose-500 to-rose-700 flex items-center justify-center flex-shrink-0 shadow-sm shadow-rose-900/25">
              <AlertOctagon className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-rose-900 dark:text-rose-200 uppercase tracking-wide">
                {MOCK_METRICS.criticalCases} Critical Value Action Cases Require Immediate Review
              </h3>
              <p className="text-xs text-rose-800 dark:text-rose-300">
                Fasting Plasma Glucose or critical parameters exceed emergency thresholds for assigned patients.
              </p>
            </div>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              const target = orders.find((o) => o.criticalValueFlagged) || orders[0];
              setCriticalModalOrder(target);
            }}
          >
            Review Critical Case
          </Button>
        </div>
      )}

      {/* Operational Dashboard Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Laboratory Operations Hub
          </h1>
          <p className="text-xs text-zinc-500">
            Real-time diagnostic order queue, phlebotomy tracking, and turnaround performance for Synk Ridge Hub.
          </p>
        </div>

        {/* Quick Action Toolbar */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<QrCode className="w-4 h-4" />}
            onClick={() => navigate('/orders')}
          >
            Scan Barcode
          </Button>
          <Button
            variant="default"
            size="sm"
            leftIcon={<PlusCircle className="w-4 h-4" />}
            onClick={() => navigate('/orders')}
          >
            Process New Order
          </Button>
        </div>
      </div>

      {/* 8 Operational Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3.5">
        <Card padding="sm" className="hover:border-brand-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Assigned Today</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-brand-400 to-brand-700 flex items-center justify-center shadow-sm shadow-brand-900/20">
              <ClipboardList className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_METRICS.todaysAssignedOrders}</div>
          <span className="text-[10px] text-brand-700 dark:text-brand-400 font-semibold">100% On Schedule</span>
        </Card>

        <Card padding="sm" className="hover:border-amber-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Pending Sample</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-sm shadow-amber-900/20">
              <TestTube2 className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_METRICS.pendingSampleCollection}</div>
          <span className="text-[10px] text-amber-700 dark:text-amber-500 font-semibold">Field & Walk-in Phlebotomy</span>
        </Card>

        <Card padding="sm" className="hover:border-blue-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Processing In-Lab</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-sm shadow-blue-900/20">
              <Clock className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_METRICS.samplesProcessing}</div>
          <span className="text-[10px] text-blue-700 dark:text-blue-500 font-semibold">Analyzers Running</span>
        </Card>

        <Card padding="sm" className="hover:border-purple-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Results Ready</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-sm shadow-purple-900/20">
              <FileCheck2 className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_METRICS.resultsReady}</div>
          <span className="text-[10px] text-purple-700 dark:text-purple-500 font-semibold">Awaiting Sign-off</span>
        </Card>

        <Card padding="sm" className="hover:border-rose-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Critical Cases</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-rose-400 to-rose-600 flex items-center justify-center shadow-sm shadow-rose-900/20">
              <AlertOctagon className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-rose-600">{MOCK_METRICS.criticalCases}</div>
          <span className="text-[10px] text-rose-600 font-bold">Action Required</span>
        </Card>

        <Card padding="sm" className="hover:border-brand-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Avg. Turnaround</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-teal-400 to-brand-700 flex items-center justify-center shadow-sm shadow-brand-900/20">
              <TrendingUp className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_METRICS.avgTurnaroundMinutes} <span className="text-xs font-normal">mins</span></div>
          <span className="text-[10px] text-brand-700 dark:text-brand-400 font-semibold">18 mins faster than SLA</span>
        </Card>

        <Card padding="sm" className="hover:border-indigo-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Pending Uploads</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-indigo-400 to-indigo-600 flex items-center justify-center shadow-sm shadow-indigo-900/20">
              <Upload className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_METRICS.pendingUploads}</div>
          <span className="text-[10px] text-indigo-700 dark:text-indigo-500 font-semibold">PDF Documents</span>
        </Card>

        <Card padding="sm" className="hover:border-emerald-300/70 hover:shadow-md transition-all">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold text-zinc-500">Dispatched Today</span>
            <span className="w-7 h-7 rounded-lg bg-linear-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-sm shadow-emerald-900/20">
              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            </span>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{MOCK_METRICS.completedToday}</div>
          <span className="text-[10px] text-emerald-700 dark:text-emerald-500 font-semibold">Pushed to Synk App</span>
        </Card>
      </div>

      {/* Main Operational Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Active Orders Workflow Table */}
        <div className="lg:col-span-2 space-y-4">
          <Card
            title="Active Operational Order Queue"
            subtitle="Prioritized list of assigned diagnostic requests requiring immediate action."
            action={
              <Button
                variant="ghost"
                size="sm"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => navigate('/orders')}
              >
                View Full Queue
              </Button>
            }
          >
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {recentOrders.map((ord) => {
                const statusConfig = getStatusBadgeConfig(ord.currentStatus);
                const priorityConfig = getPriorityBadgeConfig(ord.priority);

                return (
                  <div
                    key={ord.id}
                    onClick={() => navigate(`/order/${ord.id}`)}
                    className="py-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-xs text-zinc-900 dark:text-zinc-100">{ord.id}</span>
                        <code className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 font-mono">
                          {ord.barcodeNumber}
                        </code>
                        <span className={`px-2 py-0.5 text-[10px] rounded border ${statusConfig.bgClass} ${statusConfig.textClass} ${statusConfig.borderClass}`}>
                          {statusConfig.label}
                        </span>
                        <span className={`px-2 py-0.5 text-[10px] rounded ${priorityConfig.bgClass} ${priorityConfig.textClass}`}>
                          {priorityConfig.label}
                        </span>
                      </div>

                      <div className="text-xs text-zinc-600 dark:text-zinc-300 font-medium">
                        {ord.patient.fullName} <span className="text-zinc-400">({ord.patient.gender}, {ord.patient.age}y)</span> •{' '}
                        <span className="text-teal-700 dark:text-teal-400 font-semibold">{ord.package.name}</span>
                      </div>

                      <div className="text-[11px] text-zinc-400 flex items-center gap-2">
                        <span>Time: {ord.appointmentTime}</span>
                        <span>•</span>
                        <span>Type: {ord.collectionType.replace('_', ' ')}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {ord.currentStatus === 'PROCESSING' && (
                        <Button variant="default" size="sm" onClick={() => navigate(`/result-entry/${ord.id}`)}>
                          Result Entry
                        </Button>
                      )}
                      {ord.currentStatus === 'VALIDATION_PENDING' && (
                        <Button variant="success" size="sm" onClick={() => navigate(`/validation`)}>
                          Validate
                        </Button>
                      )}
                      {ord.currentStatus === 'SAMPLE_COLLECTED' && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => navigate(`/order/${ord.id}`)}
                        >
                          Receive Tube
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right 1 Col: Urgent Spotlight & Activity Log */}
        <div className="space-y-6">
          {/* STAT / Critical Spotlight Card */}
          <Card
            title="STAT & Critical Cases Spotlight"
            subtitle="Immediate priority cases requiring rapid sample analysis"
          >
            {criticalOrders.length === 0 ? (
              <p className="text-xs text-zinc-500 py-3 text-center">No STAT or critical cases active.</p>
            ) : (
              <div className="space-y-3">
                {criticalOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-3 bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-rose-900 dark:text-rose-200">{ord.id}</span>
                      <Badge variant="destructive">{ord.priority}</Badge>
                    </div>
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{ord.patient.fullName}</p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 line-clamp-2">{ord.clinicalNotes}</p>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => setCriticalModalOrder(ord)}
                    >
                      Inspect Critical Results
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Recent Audit Activity Stream */}
          <Card title="Live Laboratory Activity Log" subtitle="Real-time operational audit trail">
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-teal-600 mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">Fasting Plasma Glucose Flagged</p>
                  <p className="text-[11px] text-zinc-500">Order ORD-2026-9101 • 14.2 mmol/L (Critical)</p>
                  <span className="text-[10px] text-zinc-400">10 mins ago</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">STAT Sample Delivered</p>
                  <p className="text-[11px] text-zinc-500">Yaa Asantewaa Botchwey (Febrile Screen)</p>
                  <span className="text-[10px] text-zinc-400">25 mins ago</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-zinc-800 dark:text-zinc-200">Report Dispatched to Synk App</p>
                  <p className="text-[11px] text-zinc-500">Nana Adjei Boateng (Lipid Profile)</p>
                  <span className="text-[10px] text-zinc-400">1 hour ago</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Critical Value Modal if opened */}
      {criticalModalOrder && (
        <CriticalValueModal
          isOpen={Boolean(criticalModalOrder)}
          onClose={() => setCriticalModalOrder(null)}
          order={criticalModalOrder}
          onAcknowledgeAndEscalate={() => {
            setCriticalModalOrder(null);
            navigate(`/result-entry/${criticalModalOrder.id}`);
          }}
        />
      )}
    </div>
  );
};
