import { IBulbData } from '@lightbulbs/common/schemas';

interface IBulbArticleProps {
  bulb: IBulbData;
  onEdit: () => void;
  onBack: () => void;
}

/**
 * The full article-shaped component which displays detailed information about a bulb.
 * @param props.bulb The bulb object.
 * @param props.onEdit The callback that is called when "Edit" button is clicked.
 * @param props.onBack The callback that is called when "Back" button is clicked.
 * @returns The component.
 */
export const BulbArticle = (props: IBulbArticleProps) => {
  const { bulb, onEdit, onBack } = props;

  return (
    <article>
      <header>
        <button onClick={onBack}>Back</button>
        <button onClick={onEdit}>Edit</button>
        <h1>{bulb.title}</h1>
        <p>{bulb.category.name}</p>
        <p>Created at: | Last modified at: </p>
      </header>
      <section>
        <h2>Content</h2>
        <p>{bulb.content}</p>
      </section>
      <section>
        <h2>References</h2>
        <ul>
          {bulb.references.map(({ source, detail }) => (
            <li key={source.id}>{source.name}</li>
          ))}
        </ul>
      </section>
      <footer>
        <h2>Tags</h2>
        <ul>
          {bulb.tags.map((tag) => (
            <li key={tag.id}>{tag.label}</li>
          ))}
        </ul>
      </footer>
    </article>
  );
};
