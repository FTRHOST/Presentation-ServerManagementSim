import React from 'react';
import { CodePresenter } from './components/CodePresenter';

function App() {
  return (
    // The main app container is handled by index.html body style (h-screen, overflow-hidden)
    // CodePresenter handles the full layout
    <CodePresenter />
  );
}

export default App;