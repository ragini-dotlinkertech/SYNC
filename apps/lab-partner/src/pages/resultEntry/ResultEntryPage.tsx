import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  CheckCircle2,
  UploadCloud,
  FileText,
  Trash2,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Search,
  Lock,
  Download,
} from 'lucide-react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { LabeledInput as Input } from '@sync-platform/ui';
import { Button } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { useOrderStore } from '../../store/orderStore';
import { OrderResultItem, ResultFlag } from '../../types';
import { calculateResultFlag, getResultFlagConfig } from '../../utils';
import { toast } from 'sonner';

export const ResultEntryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { orders, saveOrderResults } = useOrderStore();

  const order = orders.find((o) => o.id === id) || orders[0];

  // Local state for structured results form
  const [resultsMap, setResultsMap] = useState<Record<string, OrderResultItem>>({});
  const [lastAutoSave, setLastAutoSave] = useState<string>('Just now');
  const [searchParam, setSearchParam] = useState<string>('');
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; date: string }[]>([]);

  // Initialize form state from package test parameters
  useEffect(() => {
    const initialMap: Record<string, OrderResultItem> = {};

    order.package.tests.forEach((test) => {
      test.parameters.forEach((param) => {
        // Find if already recorded in order.results
        const existing = order.results.find((r) => r.parameterId === param.id);
        const genderRef = order.patient.gender === 'FEMALE' ? param.referenceRange.female : param.referenceRange.male;
        const refText = param.referenceRange.generalText || `${genderRef.min} - ${genderRef.max} ${param.unit}`;

        initialMap[param.id] = existing || {
          testId: test.id,
          testName: test.name,
          category: test.category,
          parameterId: param.id,
          parameterName: param.name,
          unit: param.unit,
          value: '',
          flag: 'NORMAL',
          referenceRangeText: refText,
          comments: '',
        };
      });
    });

    setResultsMap(initialMap);
  }, [order]);

  // Handle value changes & auto-calculate flag
  const handleValueChange = (paramId: string, value: string, min?: number, max?: number) => {
    const numVal = parseFloat(value);
    const flag: ResultFlag = !isNaN(numVal) && min !== undefined && max !== undefined
      ? calculateResultFlag(numVal, min, max)
      : 'NORMAL';

    setResultsMap((prev) => ({
      ...prev,
      [paramId]: {
        ...prev[paramId],
        value,
        flag,
      },
    }));
  };

  const handleCommentChange = (paramId: string, comments: string) => {
    setResultsMap((prev) => ({
      ...prev,
      [paramId]: {
        ...prev[paramId],
        comments,
      },
    }));
  };

  const handleSaveDraft = () => {
    const items: OrderResultItem[] = Object.values(resultsMap);
    const hasCritical = items.some((i) => i.flag === 'CRITICAL_HIGH' || i.flag === 'CRITICAL_LOW');
    saveOrderResults(order.id, items, hasCritical);
    setLastAutoSave(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    toast.success('Result draft saved successfully');
  };

  const handleSubmitValidation = () => {
    const items: OrderResultItem[] = Object.values(resultsMap);
    const hasEmpty = items.some((i) => !i.value);
    if (hasEmpty) {
      toast.error('Please complete all parameter values before submitting for validation.');
      return;
    }

    const hasCritical = items.some((i) => i.flag === 'CRITICAL_HIGH' || i.flag === 'CRITICAL_LOW');
    saveOrderResults(order.id, items, hasCritical);
    toast.success('Results submitted for senior technologist validation!');
    navigate('/validation');
  };

  // Drag and drop upload file handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newFile = {
        name: file.name,
        size: (file.size / 1024).toFixed(0) + ' KB',
        date: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      };
      setUploadedFiles((prev) => [newFile, ...prev]);
      toast.success(`Uploaded ${file.name}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => navigate(`/order/${order.id}`)}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Structured Result Entry</h1>
              <span className="text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                {order.id}
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              Patient: <strong className="text-zinc-800 dark:text-zinc-200">{order.patient.fullName}</strong> ({order.patient.gender}, {order.patient.age}y) • Package: {order.package.name}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-zinc-400 hidden sm:inline">Auto-saved: {lastAutoSave}</span>
          <Button variant="outline" size="sm" leftIcon={<Save className="w-4 h-4" />} onClick={handleSaveDraft}>
            Save Draft
          </Button>
          <Button variant="success" size="sm" leftIcon={<CheckCircle2 className="w-4 h-4" />} onClick={handleSubmitValidation}>
            Submit for Validation
          </Button>
        </div>
      </div>

      {/* Main Form & PDF Upload Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Parameter Input Tables */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Filter inside Test Parameters */}
          <div className="flex items-center justify-between gap-3">
            <Input
              placeholder="Search parameter name (e.g. Hemoglobin, Fasting Glucose)..."
              leftIcon={<Search className="w-4 h-4" />}
              value={searchParam}
              onChange={(e) => setSearchParam(e.target.value)}
            />
          </div>

          {/* Render Test Sections */}
          {order.package.tests.map((test) => {
            const isCollapsed = collapsedSections[test.id];
            const genderRef = order.patient.gender === 'FEMALE';

            return (
              <Card key={test.id} padding="none">
                {/* Section Header */}
                <div
                  onClick={() => setCollapsedSections((prev) => ({ ...prev, [test.id]: !prev[test.id] }))}
                  className="px-4 py-3 bg-zinc-50 dark:bg-zinc-800/80 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between cursor-pointer select-none"
                >
                  <div>
                    <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{test.name}</h3>
                    <span className="text-[10px] text-zinc-500">Category: {test.category} • Tube: {test.containerType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{test.parameters.length} parameters</Badge>
                    {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                  </div>
                </div>

                {/* Section Body */}
                {!isCollapsed && (
                  <div className="p-4 space-y-4">
                    {test.parameters
                      .filter((p) => !searchParam || p.name.toLowerCase().includes(searchParam.toLowerCase()))
                      .map((param) => {
                        const current = resultsMap[param.id];
                        const refObj = genderRef ? param.referenceRange.female : param.referenceRange.male;
                        const flagConfig = getResultFlagConfig(current?.flag || 'NORMAL');

                        return (
                          <div
                            key={param.id}
                            className={`p-3.5 rounded-xl border transition-colors ${
                              current?.flag === 'CRITICAL_HIGH' || current?.flag === 'CRITICAL_LOW'
                                ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-900'
                                : current?.flag === 'HIGH' || current?.flag === 'LOW'
                                ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900'
                                : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
                            }`}
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-3 items-start gap-3">
                              {/* Parameter Name & Reference Range */}
                              <div>
                                <label className="text-xs font-bold text-zinc-900 dark:text-zinc-100 block">
                                  {param.name}
                                </label>
                                <span className="text-[11px] text-zinc-500 block mt-0.5">
                                  Ref Range: {refObj.min} - {refObj.max} {param.unit}
                                </span>
                              </div>

                              {/* Numeric / Select Value Input */}
                              <div>
                                {param.valueType === 'SELECT' ? (
                                  <select
                                    value={current?.value || ''}
                                    onChange={(e) => handleValueChange(param.id, e.target.value)}
                                    className="w-full text-xs rounded-lg border border-zinc-300 p-2 bg-white text-zinc-900"
                                  >
                                    <option value="">-- Select Result --</option>
                                    {param.options?.map((opt) => (
                                      <option key={opt} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <Input
                                      type="number"
                                      step="0.1"
                                      placeholder={`Enter ${param.unit}`}
                                      value={current?.value || ''}
                                      onChange={(e) =>
                                        handleValueChange(param.id, e.target.value, refObj.min, refObj.max)
                                      }
                                    />
                                    <span className="text-xs text-zinc-500 font-semibold whitespace-nowrap">{param.unit}</span>
                                  </div>
                                )}
                              </div>

                              {/* Flag Status Badge & Remarks */}
                              <div className="flex flex-col gap-1 sm:items-end">
                                <span className={`px-2.5 py-0.5 text-[10px] rounded font-bold ${flagConfig.bgClass}`}>
                                  {flagConfig.label}
                                </span>
                                <Input
                                  placeholder="Technologist remark..."
                                  value={current?.comments || ''}
                                  onChange={(e) => handleCommentChange(param.id, e.target.value)}
                                  className="text-[11px] h-7"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Right 1 Col: Drag & Drop PDF Attachment Upload */}
        <div className="space-y-6">
          <Card title="Instrument PDF / Document Attachment">
            <div className="space-y-4 text-xs">
              {/* Drag & Drop Box */}
              <label className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-teal-600 dark:hover:border-teal-500 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-zinc-50 dark:bg-zinc-800/40">
                <UploadCloud className="w-8 h-8 text-teal-600 mb-2" />
                <span className="font-bold text-zinc-800 dark:text-zinc-200 block">Drag & Drop PDF Instrument Report</span>
                <span className="text-[11px] text-zinc-400 block mt-0.5">Or click to browse from workstation</span>
                <input type="file" accept=".pdf,image/*" onChange={handleFileUpload} className="hidden" />
              </label>
              <p className="text-[10px] text-zinc-400 italic">
                Demo mode — files are not uploaded to a server in this build.
              </p>

              {/* Uploaded Documents List */}
              <div className="space-y-2">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300 block">Attached Documents ({uploadedFiles.length})</span>
                {uploadedFiles.length === 0 ? (
                  <p className="text-zinc-400 text-[11px] italic">No instrument PDFs uploaded yet.</p>
                ) : (
                  uploadedFiles.map((f, i) => (
                    <div key={i} className="p-2.5 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 flex items-center justify-between">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <FileText className="w-4 h-4 text-teal-600 flex-shrink-0" />
                        <div className="overflow-hidden">
                          <p className="font-semibold text-zinc-800 dark:text-zinc-200 truncate">{f.name}</p>
                          <span className="text-[10px] text-zinc-400">{f.size} • {f.date}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setUploadedFiles((prev) => prev.filter((_, idx) => idx !== i))}
                        className="p-1 text-zinc-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
