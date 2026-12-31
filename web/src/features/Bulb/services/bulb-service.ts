import { AppError } from '@lightbulbs/common/error';
import {
  BulbDataSchema,
  BulbListSchema,
  IBulbCreateInput,
  IBulbData,
  IBulbList,
  IBulbUpdateInput,
} from '@lightbulbs/common/schemas';

/**
 * The service which handles interactions with the API related to bulb data.
 */
export const service = {
  /**
   * Calls endpoint to fetch all bulbs.
   * @returns The list of bulbs.
   */
  find: async (): Promise<IBulbList> => {
    const response = await fetch('/api/bulb');

    const { success, data, error } = (await response.json()) as
      | { success: true; data: unknown; error: null }
      | { success: false; data: null; error: AppError };

    if (!success) {
      throw error;
    }

    if (!BulbListSchema.validate(data)) {
      throw new AppError({ name: 'InvalidData', message: `Not recognized: ${JSON.stringify(data)}` });
    }

    return data;
  },

  /**
   * Calls endpoint to fetch a bulb's detail.
   * @param params.id The id of the bulb to fetch.
   * @returns The bulb data.
   */
  fetch: async ({ id }: { id: string }): Promise<IBulbData> => {
    const response = await fetch(`/api/bulb/${id}`);

    const { success, data, error } = (await response.json()) as
      | { success: true; data: unknown; error: null }
      | { success: false; data: null; error: AppError };

    if (!success) {
      throw error;
    }

    if (!BulbDataSchema.validate(data)) {
      throw new AppError({ name: 'InvalidData', message: `Not recognized: ${JSON.stringify(data)}` });
    }

    return data;
  },

  /**
   * Calls endpoint to add a new bulb.
   * @param bulb The new bulb's data.
   * @returns The created bulb.
   */
  add: async (bulb: IBulbCreateInput): Promise<IBulbData> => {
    const response = await fetch('/api/bulb', {
      method: 'POST',
      headers: {
        ['Accept']: 'application/json',
        ['Content-Type']: 'application/json',
      },
      body: JSON.stringify(bulb),
    });

    const { success, data, error } = (await response.json()) as
      | { success: true; data: unknown; error: null }
      | { success: false; data: null; error: AppError };

    if (!success) {
      throw error;
    }

    if (!BulbDataSchema.validate(data)) {
      throw new AppError({ name: 'InvalidData', message: `Not recognized: ${JSON.stringify(data)}` });
    }

    return data;
  },

  /**
   * Calls endpoint to edit an existing bulb.
   * @param id The id of the bulb to edit.
   * @param bulb The bulb's changed data.
   * @returns The updated bulb.
   */
  edit: async (id: string, bulb: IBulbUpdateInput): Promise<IBulbData> => {
    const response = await fetch(`/api/bulb/${id}`, {
      method: 'PATCH',
      headers: {
        ['Accept']: 'application/json',
        ['Content-Type']: 'application/json',
      },
      body: JSON.stringify(bulb),
    });

    const { success, data, error } = (await response.json()) as
      | { success: true; data: unknown; error: null }
      | { success: false; data: null; error: AppError };

    if (!success) {
      throw error;
    }

    if (!BulbDataSchema.validate(data)) {
      throw new AppError({ name: 'InvalidData', message: `Not recognized: ${JSON.stringify(data)}` });
    }

    return data;
  },
};
