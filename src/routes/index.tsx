import { createFileRoute } from '@tanstack/react-router';
import App from '../App';

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  return (
    <div className="w-full h-full flex flex-col">
      <App />
    </div>
  );
}
