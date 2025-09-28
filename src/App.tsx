import './App.css';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/routes';
import AppLayout from './layouts/AppLayout';

function App() {
  return (
    <BrowserRouter>
      {/* <AppRoutes /> */}
      <AppLayout/>
    </BrowserRouter>
  );
}

export default App;
