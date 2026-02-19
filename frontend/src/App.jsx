import { Toaster } from 'react-hot-toast';
import './App.css';
import Home from './pages/Home';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '8px',
            fontSize: '14px',
          },
        }}
      />
      <Home />
    </>
  );
}

export default App;
