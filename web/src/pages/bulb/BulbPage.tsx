import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { BulbArticle, BulbForm, IBulbUpdateInput, useBulb } from '../../features/Bulb';

/**
 * Page that displays and edits an existing bulb.
 */
export const BulbPage = () => {
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState<boolean>(false);
  const { id } = useParams();

  const { bulb, update } = useBulb(id);

  // The handler for "save bulb" event.
  async function handleSave(bulb: IBulbUpdateInput) {
    if (id && update) {
      await update(id, bulb);

      setEditMode(false);
    }
  }

  return (
    <main>
      {bulb ? (
        <>
          {editMode ? (
            <BulbForm bulb={bulb} onSave={handleSave} onCancel={() => setEditMode(false)} />
          ) : (
            <BulbArticle bulb={bulb} onEdit={() => setEditMode(true)} onBack={() => navigate('/')} />
          )}
        </>
      ) : (
        <></>
      )}
    </main>
  );
};
