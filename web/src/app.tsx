import { Route, Routes } from 'react-router';
import { BulbPage } from './pages/bulb/BulbPage';
import { BulbsPage } from './pages/bulb/BulbsPage';
import { NewBulbPage } from './pages/bulb/NewBulbPage';

export const App = () => (
  <Routes>
    <Route index element={<BulbsPage />} />
    <Route path="new" element={<NewBulbPage />} />
    <Route path=":id" element={<BulbPage />} />
  </Routes>
);
