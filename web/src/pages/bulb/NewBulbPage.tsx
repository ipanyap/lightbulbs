import { useNavigate } from 'react-router';
import { BulbForm, IBulbCreateInput, useBulb } from '../../features/Bulb';

/**
 * Page that adds a new bulb.
 */
export const NewBulbPage = () => {
  const navigate = useNavigate();
  const { create } = useBulb();

  // The handler for "save bulb" event.
  async function handleSave(bulb: IBulbCreateInput) {
    if (create) {
      await create(bulb);

      navigate('/');
    }
  }

  return (
    <main>
      <header>
        <h1>New Bulb</h1>
      </header>
      <BulbForm onSave={handleSave} onCancel={() => navigate('/')} />
    </main>
  );
};
