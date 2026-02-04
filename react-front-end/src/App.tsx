import { BrowserRouter } from 'react-router-dom';

import AppRoutes from './routes/appRoutes.tsx';

const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );

}

export default App;
