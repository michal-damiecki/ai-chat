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
    <div className="flex flex-1 bg-gray-50 text-gray-900">
      <aside className="hidden w-64 flex-col border-r bg-white md:flex">
        <div className="border-b px-4 py-3">
          <h1 className="text-lg font-semibold">AI Chat</h1>
        </div>
        <div className="space-y-2 overflow-auto p-4">
          <button className="w-full rounded-md border px-3 py-2 text-left hover:bg-gray-50">
            New chat
          </button>
          <div className="pt-2 text-xs text-gray-500 uppercase">Recent</div>
          <ul className="space-y-1">
            <li>
              <button className="w-full truncate rounded px-3 py-2 text-left hover:bg-gray-50">
                Placeholder conversation
              </button>
            </li>
          </ul>
        </div>
        <div className="mt-auto border-t p-4">
          <div className="text-sm text-gray-600">
            Signed in as <span className="font-medium">you</span>
          </div>
        </div>
      </aside>

      <main className="flex flex-1 flex-col">
        <header className="sticky top-0 flex items-center gap-2 border-b bg-white px-4 py-3">
          <div className="grid size-8 place-items-center rounded bg-sky-100 font-semibold text-sky-700">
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
                  className={`max-w-[80%] rounded-2xl px-4 py-2 shadow ${
                    m.role === 'user'
                      ? 'bg-sky-600 text-white'
                      : 'border bg-white text-gray-900'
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
                className="flex-1 resize-none rounded-md border px-3 py-2 shadow-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-700 disabled:opacity-50"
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
