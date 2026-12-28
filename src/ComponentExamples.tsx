import { IconCheck, IconEdit, IconTrash } from '@tabler/icons-react';
import { useId, useRef, useState, type FormEvent } from 'react';
import { Badge } from './components/Badge';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Input } from './components/Input';

type EmailCheck = 'draft' | 'missing' | 'invalid' | 'valid';

const errorMessages: Partial<Record<EmailCheck, string>> = {
  missing: 'Enter an email address.',
  invalid: 'Use an address in the format alex@example.com.',
};

export function ComponentExamples() {
  const formId = useId();
  const emailRef = useRef<HTMLInputElement>(null);
  const [check, setCheck] = useState<EmailCheck>('draft');
  const error = errorMessages[check];
  const isValid = check === 'valid';

  function checkEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const field = emailRef.current;

    if (!field) return;

    if (field.validity.valueMissing) {
      setCheck('missing');
      return;
    }

    setCheck(field.validity.valid ? 'valid' : 'invalid');
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
      <Card className="grid gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-2xl tracking-tight text-emerald-950">Reminder email</h3>
          <Badge tone={isValid ? 'success' : 'neutral'}>{isValid ? 'Checked' : 'Draft'}</Badge>
        </div>
        <form
          id={formId}
          aria-label="Reminder email example"
          className="grid gap-4"
          noValidate
          onSubmit={checkEmail}
          onReset={() => setCheck('draft')}
        >
          <Input
            ref={emailRef}
            name="email"
            label="Email address"
            type="email"
            required
            placeholder="alex@example.com"
            hint="Use a sample email address."
            error={error}
            onInput={() => setCheck('draft')}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" icon={IconCheck}>Check email</Button>
            <Button type="reset" variant="secondary">Reset</Button>
          </div>
          <p role="status" className="min-h-5 text-sm font-medium text-emerald-900">
            {isValid && 'Email format looks good.'}
            {error && <span className="sr-only">{error}</span>}
          </p>
        </form>
      </Card>

      <Card variant="tinted" className="grid gap-6">
        <div className="grid gap-3">
          <h3 className="font-serif text-2xl tracking-tight text-emerald-950">Appointment statuses</h3>
          <ul className="flex flex-wrap gap-2">
            <li><Badge tone="info">Scheduled</Badge></li>
            <li><Badge tone="success">Confirmed</Badge></li>
            <li><Badge tone="warning">Needs review</Badge></li>
            <li><Badge tone="danger">Cancelled</Badge></li>
          </ul>
        </div>
        <div className="grid gap-3 border-t border-emerald-200 pt-5">
          <h3 className="text-sm font-semibold text-emerald-950">Draft actions</h3>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="ghost" icon={IconEdit} onClick={() => emailRef.current?.focus()}>
              Edit email
            </Button>
            <Button size="sm" variant="danger" type="reset" form={formId} icon={IconTrash}>
              Discard draft
            </Button>
            <Button size="sm" variant="secondary" disabled>Send reminder</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
