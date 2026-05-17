import { Counter } from "@/components/Counter";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Redux-like Store with useContext
          </h1>
          <p className="text-xl text-gray-600">
            Global State Management Demo
          </p>
        </div>

        <Counter />

        <div className="bg-white rounded-lg shadow p-6 max-w-md">
          <h2 className="text-lg font-bold mb-4">📋 Quick Start</h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✅ Store setup completed in <code className="bg-gray-100 px-2 py-1 rounded">/store</code></li>
            <li>✅ Provider integrated in <code className="bg-gray-100 px-2 py-1 rounded">app/layout.tsx</code></li>
            <li>✅ Try the Counter component above</li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-md">
          <h2 className="text-lg font-bold mb-3">📚 Learn More</h2>
          <p className="text-sm text-gray-700 mb-4">
            Check out <code className="bg-gray-100 px-2 py-1 rounded">STORE_GUIDE.md</code> for detailed setup and usage instructions.
          </p>
          <div className="space-y-1 text-sm">
            <p><strong>📁 Store structure:</strong></p>
            <code className="text-xs bg-gray-100 p-2 rounded block">
              store/ → types, reducers, actions, hooks
            </code>
          </div>
        </div>
      </div>
    </main>
  );
}
