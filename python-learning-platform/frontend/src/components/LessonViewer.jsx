import { useState } from 'react';
import Editor from '@monaco-editor/react';
import axios from 'axios';

export default function LessonViewer({ lesson }) {
  const [code, setCode] = useState(lesson?.starterCode || '');
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [error, setError] = useState(null);

  const runCode = async () => {
    setRunning(true);
    setError(null);
    try {
      const response = await axios.post('/api/run-code', { code });
      setOutput(response.data.output);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to run code');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 grid grid-cols-2 gap-4 p-4">
        {/* Left side - Lesson content */}
        <div className="overflow-auto">
          <div className="bg-white rounded-lg shadow p-6">
            <h1 className="text-2xl font-bold mb-4">{lesson?.title}</h1>
            <div className="prose max-w-none">
              {lesson?.content}
            </div>
          </div>
        </div>

        {/* Right side - Code editor and output */}
        <div className="flex flex-col space-y-4">
          <div className="flex-1 bg-white rounded-lg shadow overflow-hidden">
            <Editor
              height="100%"
              defaultLanguage="python"
              theme="vs-dark"
              value={code}
              onChange={setCode}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                automaticLayout: true,
              }}
            />
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold">Output</h3>
              <button
                onClick={runCode}
                disabled={running}
                className={`px-4 py-2 rounded-md text-white ${
                  running
                    ? 'bg-blue-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {running ? 'Running...' : 'Run Code'}
              </button>
            </div>

            {error ? (
              <div className="text-red-600 font-mono text-sm whitespace-pre-wrap">
                {error}
              </div>
            ) : (
              <pre className="bg-gray-100 p-4 rounded font-mono text-sm whitespace-pre-wrap">
                {output || 'Click "Run Code" to see output'}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
