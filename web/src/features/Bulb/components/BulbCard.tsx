import { IBulbList } from '@lightbulbs/common/schemas';

interface IBulbCardProps {
  bulb: IBulbList[number];
}

/**
 * The card-shaped component which displays summarized information about a bulb.
 * @param props.bulb The bulb object.
 * @returns The component.
 */
export const BulbCard = (props: IBulbCardProps) => {
  const { bulb } = props;

  return (
    <article key={bulb.id}>
      <h2>{bulb.title}</h2>
      <p>{bulb.content}</p>
      <footer>
        <ul>
          {bulb.tags.map((tag) => (
            <li key={tag.id}>{tag.id}</li>
          ))}
        </ul>
      </footer>
    </article>
  );
};
