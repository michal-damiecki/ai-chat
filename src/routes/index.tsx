import { createFileRoute } from '@tanstack/react-router';

import App from '../App';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="flex h-full w-full flex-col">
      <App />
    </div>
  );
}
