import { SubmitEvent, useState } from 'react';
import {
  BulbCreateInputSchema,
  BulbUpdateInputSchema,
  IBulbCreateInput,
  IBulbData,
  IBulbUpdateInput,
} from '@lightbulbs/common/schemas';

type IBulbFormProps =
  | {
      onSave: (bulb: IBulbCreateInput) => Promise<void>;
      onCancel: () => void;
    }
  | {
      bulb: IBulbData;
      onSave: (bulb: IBulbUpdateInput) => Promise<void>;
      onCancel: () => void;
    };

/**
 * The form component which either creates or updates a bulb. The operation mode is determined by the parameters.
 * @param props.bulb In update mode, the existing bulb's data. In create mode, none.
 * @param props.onSave The callback that is called when "Save" button is clicked. The callback parameter type depends on the operation.
 * @param props.onCancel The callback that is called when "Cancel" button is clicked.
 * @returns The component.
 */
export const BulbForm = (props: IBulbFormProps) => {
  const { onCancel } = props;

  const initialData = 'bulb' in props ? BulbUpdateInputSchema.trim(props.bulb) : BulbCreateInputSchema.initialize();
  const [data, setData] = useState<IBulbCreateInput | IBulbUpdateInput>(initialData);

  // The handler for Submit event.
  function handleSave(e: SubmitEvent) {
    e.preventDefault();

    if ('bulb' in props) {
      if (BulbUpdateInputSchema.validate(data)) {
        props.onSave(data);
      }
    } else {
      if (BulbCreateInputSchema.validate(data)) {
        props.onSave(data);
      }
    }
  }

  return (
    <form onSubmit={handleSave}>
      {/* Input title */}
      <div>
        <label htmlFor="title">Title</label>
        <input
          name="title"
          type="text"
          value={data.title}
          onChange={(e) => {
            const { value } = e.target;
            setData((current_data) => ({ ...current_data, title: value }));
          }}
        />
      </div>
      {/* Input category (only in create mode) */}
      {'category' in data && (
        <div>
          <label htmlFor="category">Category</label>
          <input
            name="category"
            type="text"
            value={data.category.id}
            onChange={(e) => {
              const { value } = e.target;
              setData((current_data) => ({ ...current_data, category: { id: value } }));
            }}
          />
        </div>
      )}
      {/* Input content */}
      <div>
        <label htmlFor="content">Content</label>
        <textarea
          name="content"
          rows={10}
          value={data.content}
          onChange={(e) => {
            const { value } = e.target;
            setData((current_data) => ({ ...current_data, content: value }));
          }}
        />
      </div>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
      <button type="submit">Save</button>
    </form>
  );
};
