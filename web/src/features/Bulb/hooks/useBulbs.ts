import { useEffect, useState } from 'react';
import { AppError } from '@lightbulbs/common/error';
import { IBulbList } from '@lightbulbs/common/schemas';
import { service as bulb_service } from '../services/bulb-service';

/**
 * The hook which handles a bulb list's states and its operations.
 * @returns The states and operations.
 */
export function useBulbs() {
  const [bulbs, setBulbs] = useState<IBulbList>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  // The fetch operation.
  const findBulbs = async () => {
    setLoading(true);
    try {
      const data = await bulb_service.find();

      setBulbs(data);
      setError(null);
    } catch (e) {
      setError(new AppError((e as Error).message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    findBulbs();
  }, []);

  return {
    bulbs,
    loading,
    error,
    refetch: findBulbs,
  };
}
