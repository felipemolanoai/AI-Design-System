import { IconMessageCircle, IconSend } from '@tabler/icons-react';
import { useState, type FormEvent } from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';

export default function Antes() {
  const [messages, setMessages] = useState<string[]>([]);
  const [draft, setDraft] = useState('');

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    setMessages((previous) => [...previous, message]);
    setDraft('');
  }

  return (
    <main lang="en" className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-stone-50 px-5 py-8 text-stone-900 sm:px-8 sm:py-12">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="grid gap-2">
            <p className="text-sm font-semibold text-emerald-800">HEALTHCARE APP</p>
            <h1 className="font-serif text-4xl tracking-tight text-emerald-950 sm:text-5xl">Your assistant</h1>
            <p className="max-w-xl leading-relaxed text-stone-600">A space to write down your questions and keep the conversation in one place.</p>
          </div>
          <Badge tone="info">Local preview</Badge>
        </header>

        <Card className="flex flex-1 flex-col gap-6" padding="lg">
          <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <h2 className="text-lg font-semibold text-emerald-950">Conversation</h2>
            <span className="text-sm text-stone-600">{messages.length} {messages.length === 1 ? 'message' : 'messages'}</span>
          </div>

          <div className="flex flex-1 flex-col justify-end" aria-live="polite" aria-relevant="additions text">
            {messages.length === 0 ? (
              <div className="mx-auto grid max-w-sm justify-items-center gap-3 py-12 text-center">
                <span className="rounded-full bg-emerald-100 p-4 text-emerald-800"><IconMessageCircle aria-hidden="true" size={28} /></span>
                <h3 className="font-serif text-2xl text-emerald-950">Start a conversation</h3>
                <p className="text-sm leading-relaxed text-stone-600">Your messages will appear here. Write a question below to get started.</p>
              </div>
            ) : (
              <ol aria-label="Message history" className="grid gap-4">
                {messages.map((message, index) => (
                  <li key={index} className="ml-auto max-w-full sm:max-w-[80%]">
                    <p className="mb-1 text-right text-xs font-semibold text-stone-600">You</p>
                    <div className="rounded-2xl bg-emerald-100 px-4 py-3 text-sm leading-relaxed break-words text-emerald-950">{message}</div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          <form onSubmit={sendMessage} className="grid gap-3 border-t border-stone-200 pt-5">
            <Input label="Your message" name="message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a message..." />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-stone-600">Messages stay on this page; no assistant is connected.</p>
              <Button type="submit" icon={IconSend} disabled={!draft.trim()}>Send message</Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  );
}
