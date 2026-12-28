import { Type } from 'typebox';
import Schema from 'typebox/schema';
import Value from 'typebox/value';

/**
 * Common building blocks for all schemas.
 */

const GeneralDescriptor = Type.Object({
  id: Type.String(),
});

const CategoryDescriptor = Type.Object({
  id: Type.String(),
  name: Type.String(),
});

const ReferenceSourceDescriptor = CategoryDescriptor;

const TagDescriptor = Type.Object({
  id: Type.String(),
  label: Type.String(),
});

const PastVersion = Type.Object({
  content: Type.String(),
});

/**
 * Data of a single bulb.
 */
const BulbData = Type.Object({
  id: Type.String(),
  title: Type.String(),
  category: CategoryDescriptor,
  content: Type.String(),
  references: Type.Array(
    Type.Object({
      source: ReferenceSourceDescriptor,
      detail: Type.Union([Type.String(), Type.Null()]),
    })
  ),
  tags: Type.Array(TagDescriptor),
  past_versions: Type.Array(PastVersion),
});

/**
 * List of bulbs summary.
 */
const BulbList = Type.Array(
  Type.Object({
    id: Type.String(),
    title: Type.String(),
    category: GeneralDescriptor,
    content: Type.String(),
    references: Type.Array(
      Type.Object({
        source: GeneralDescriptor,
        detail: Type.Union([Type.String(), Type.Null()]),
      })
    ),
    tags: Type.Array(GeneralDescriptor),
    past_versions: Type.Array(PastVersion),
  })
);

/**
 * Submission input for updating a bulb.
 */
const BulbUpdateInput = Type.Pick(BulbData, Type.Union([Type.Literal('title'), Type.Literal('content')]));

/**
 * Submission input for creating a new bulb.
 */
const BulbCreateInput = Type.Intersect([
  BulbUpdateInput,
  Type.Object({ category: Type.Object({ id: Type.String() }) }),
]);

/**
 * TypeScript types.
 */

export type IBulbData = Type.Static<typeof BulbData>;

export type IBulbList = Type.Static<typeof BulbList>;

export type IBulbCreateInput = Type.Static<typeof BulbCreateInput>;

export type IBulbUpdateInput = Type.Static<typeof BulbUpdateInput>;

/**
 * TypeBox validators.
 */

const BulbDataValidator = Schema.Compile(BulbData);

const BulbListValidator = Schema.Compile(BulbList);

const BulbCreateInputValidator = Schema.Compile(BulbCreateInput);

const BulbUpdateInputValidator = Schema.Compile(BulbUpdateInput);

/**
 * Reusable schema utilities.
 */

export const BulbDataSchema = {
  validate: (data: unknown) => BulbDataValidator.Check(data),
  initialize: () => Value.Create(BulbData),
  trim: (data: IBulbData) => Value.Clean(BulbData, Value.Clone(data)) as IBulbData,
};

export const BulbListSchema = {
  validate: (data: unknown) => BulbListValidator.Check(data),
  initialize: () => Value.Create(BulbList),
  trim: (data: IBulbList) => Value.Clean(BulbList, Value.Clone(data)) as IBulbList,
};

export const BulbCreateInputSchema = {
  validate: (data: unknown) => BulbCreateInputValidator.Check(data),
  initialize: () => Value.Create(BulbCreateInput),
  trim: (data: IBulbCreateInput) => Value.Clean(BulbCreateInput, Value.Clone(data)) as IBulbCreateInput,
};

export const BulbUpdateInputSchema = {
  validate: (data: unknown) => BulbUpdateInputValidator.Check(data),
  initialize: () => Value.Create(BulbUpdateInput),
  trim: (data: IBulbUpdateInput) => Value.Clean(BulbUpdateInput, Value.Clone(data)) as IBulbUpdateInput,
};
