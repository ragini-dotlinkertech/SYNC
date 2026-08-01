import React, { useMemo, useState } from 'react';
import { MapPin, Users, Clock } from 'lucide-react';
import { SimpleCard as Card } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { LabeledSelect as Select } from '@sync-platform/ui';
import { MOCK_SCHEDULE } from '../../constants/mockData';

export const CollectionSchedulePage: React.FC = () => {
  const cities = useMemo(() => {
    const unique = Array.from(new Set(MOCK_SCHEDULE.map((s) => s.city)));
    return unique;
  }, []);

  const [cityFilter, setCityFilter] = useState<string>('ALL');

  const filteredSchedule = useMemo(() => {
    return MOCK_SCHEDULE.filter((s) => cityFilter === 'ALL' || s.city === cityFilter);
  }, [cityFilter]);

  const totalPatients = filteredSchedule.reduce((sum, s) => sum + s.patientCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Collection Schedule</h1>
          <p className="text-xs text-zinc-500">
            Today's scheduled collection slots grouped by time, across all assigned centres.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline">{totalPatients} patients scheduled</Badge>
        </div>
      </div>

      <Card padding="md">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            label=""
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            options={[
              { label: 'All Cities', value: 'ALL' },
              ...cities.map((c) => ({ label: c, value: c })),
            ]}
          />
        </div>
      </Card>

      <div className="space-y-3">
        {filteredSchedule.length === 0 ? (
          <Card padding="lg">
            <p className="text-xs text-zinc-500 text-center">No collection slots scheduled for this filter.</p>
          </Card>
        ) : (
          filteredSchedule.map((slot) => (
            <Card key={slot.id} padding="md">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-2 sm:w-48 flex-shrink-0">
                  <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{slot.timeSlot}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />
                    <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate">{slot.centre}</span>
                    <span className="text-[10px] text-zinc-400">• {slot.city}</span>
                  </div>
                  {slot.notes ? (
                    <p className="text-[10px] text-amber-700 dark:text-amber-400 mt-0.5">{slot.notes}</p>
                  ) : null}
                </div>

                <div className="text-xs text-zinc-600 dark:text-zinc-400 sm:w-56 flex-shrink-0">
                  Assigned: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{slot.assignedStaff}</span>
                </div>

                <div className="flex items-center gap-1.5 sm:w-32 flex-shrink-0 justify-start sm:justify-end">
                  <Users className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">{slot.patientCount}</span>
                  <span className="text-[10px] text-zinc-400">patients</span>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
