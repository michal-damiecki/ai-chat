import { useEffect, useRef, useState } from 'react';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your AI assistant. Ask me anything.",
    },
    { id: '2', role: 'user', content: 'Show me a placeholder UI.' },
    {
      id: '3',
      role: 'assistant',
      content: 'Here is a simple chat layout using Tailwind.',
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: text },
    ]);
    setInput('');
  }

  return (
    <div className="flex-1 flex bg-gray-50 text-gray-900">
      <aside className="hidden md:flex w-64 flex-col border-r bg-white">
        <div className="px-4 py-3 border-b">
          <h1 className="text-lg font-semibold">AI Chat</h1>
        </div>
        <div className="p-4 space-y-2 overflow-auto">
          <button className="w-full rounded-md border px-3 py-2 text-left hover:bg-gray-50">
            New chat
          </button>
          <div className="text-xs uppercase text-gray-500 pt-2">Recent</div>
          <ul className="space-y-1">
            <li>
              <button className="w-full truncate rounded px-3 py-2 text-left hover:bg-gray-50">
                Placeholder conversation
              </button>
            </li>
          </ul>
        </div>
        <div className="mt-auto p-4 border-t">
          <div className="text-sm text-gray-600">
            Signed in as <span className="font-medium">you</span>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="sticky top-0 bg-white border-b px-4 py-3 flex items-center gap-2">
          <div className="size-8 rounded bg-sky-100 text-sky-700 grid place-items-center font-semibold">
            AI
          </div>
          <div className="font-medium">New chat</div>
          <div className="ml-auto">
            <a
              href="https://tailwindcss.com"
              target="_blank"
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Tailwind
            </a>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4">
          <div className="mx-auto max-w-2xl space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${
                  m.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`rounded-2xl px-4 py-2 max-w-[80%] shadow ${
                    m.role === 'user'
                      ? 'bg-sky-600 text-white'
                      : 'bg-white border text-gray-900'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>
        </div>

        <form onSubmit={handleSend} className="border-t bg-white">
          <div className="mx-auto max-w-2xl p-4">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={1}
                placeholder="Type a message..."
                className="flex-1 resize-none rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="submit"
                className="rounded-md bg-sky-600 px-4 py-2 text-white font-medium hover:bg-sky-700 disabled:opacity-50"
                disabled={!input.trim()}
              >
                Send
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              This is a placeholder UI. No backend yet.
            </p>
          </div>
        </form>
      </main>
    </div>
  );
}

export default App;
