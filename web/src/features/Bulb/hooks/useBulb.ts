import { useEffect, useState } from 'react';
import { AppError } from '@lightbulbs/common/error';
import { IBulbCreateInput, IBulbData, IBulbUpdateInput } from '@lightbulbs/common/schemas';
import { service as bulb_service } from '../services/bulb-service';

/**
 * The hook which handles a single bulb's states and its operations.
 * @param id If starting with an existing bulb, the bulb id. Otherwise, undefined.
 * @returns The states and operations.
 */
export function useBulb(id?: string | undefined) {
  const [bulb, setBulb] = useState<IBulbData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  // The fetch operation (existing bulb only).
  const fetchBulb = id
    ? async () => {
        setLoading(true);
        try {
          const data = await bulb_service.fetch({ id });

          setBulb(data);
          setError(null);
        } catch (e) {
          setError(new AppError((e as Error).message));
        } finally {
          setLoading(false);
        }
      }
    : null;

  // The edit operation (existing bulb only).
  const updateBulb = id
    ? async (id: string, bulb: IBulbUpdateInput) => {
        setLoading(true);
        try {
          const data = await bulb_service.edit(id, bulb);

          setBulb(data);
          setError(null);
        } catch (e) {
          setError(new AppError((e as Error).message));
        } finally {
          setLoading(false);
        }
      }
    : null;

  // The add operation (empty bulb only).
  const createBulb = id
    ? null
    : async (bulb: IBulbCreateInput) => {
        setLoading(true);
        try {
          const data = await bulb_service.add(bulb);

          setBulb(data);
          setError(null);
        } catch (e) {
          setError(new AppError((e as Error).message));
        } finally {
          setLoading(false);
        }
      };

  useEffect(() => {
    if (fetchBulb) {
      fetchBulb();
    }
  }, []);

  return {
    bulb,
    loading,
    error,
    refetch: fetchBulb,
    update: updateBulb,
    create: createBulb,
  };
}
