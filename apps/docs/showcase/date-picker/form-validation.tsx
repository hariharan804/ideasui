'use client';

import type { SubmitEvent } from 'react';

import { useState } from 'react';
import { Button, Chip, DatePicker, InputField, Switch, type CalendarDate } from '@ideasui/react';

export function FormValidation() {
  const [date, setDate] = useState<CalendarDate | null>(null);
  const [reason, setReason] = useState('');
  const [isHalfDay, setIsHalfDay] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);

  const isDateInvalid = submitted && !date;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!date) {
      setSuccess(false);

      return;
    }
    setSuccess(true);
  }

  function handleReset() {
    setDate(null);
    setReason('');
    setIsHalfDay(false);
    setSubmitted(false);
    setSuccess(false);
  }

  return (
    <form
      className="border-border-base bg-surface flex w-full max-w-md flex-col gap-4 rounded-2xl border p-5 shadow-xs"
      onSubmit={handleSubmit}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-content-primary text-sm font-semibold">Request Time Off</p>
          <p className="text-content-muted text-xs">Try submitting without picking a date</p>
        </div>
        {success ? (
          <Chip color="success" size="sm" variant="soft">
            Submitted
          </Chip>
        ) : null}
      </div>

      <DatePicker
        isRequired
        errorMessage="Please select a leave date before submitting."
        isInvalid={isDateInvalid}
        label="Leave date"
        name="leaveDate"
        value={date}
        onChange={(next) => {
          setDate(next);
          setSuccess(false);
        }}
      />

      <InputField
        label="Reason (optional)"
        placeholder="Personal appointment, travel..."
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <Switch isSelected={isHalfDay} size="sm" onChange={setIsHalfDay}>
        Half-day request
      </Switch>

      <div className="flex items-center justify-end gap-2 pt-1">
        <Button size="sm" type="button" variant="outline" onPress={handleReset}>
          Reset
        </Button>
        <Button size="sm" type="submit">
          Submit request
        </Button>
      </div>
    </form>
  );
}
