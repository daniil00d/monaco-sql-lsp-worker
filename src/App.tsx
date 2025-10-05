import { Editor } from '@monaco-editor/react';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Editor
        height="100vh"
        defaultLanguage="typescript"
        defaultValue="// Добро пожаловать в Monaco Editor!"
        theme="vs-dark"
        options={{
          fontSize: 14,
          minimap: { enabled: true },
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />
    </div>
  );
}

export default App;