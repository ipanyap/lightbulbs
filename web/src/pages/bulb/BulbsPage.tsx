import { Link, useNavigate } from 'react-router';
import { BulbCard, useBulbs } from '../../features/Bulb';

/**
 * Page that lists current existing bulbs.
 */
export const BulbsPage = () => {
  const navigate = useNavigate();
  const { bulbs } = useBulbs();

  return (
    <main>
      <search>
        {/* <form role="search">
          <input type="search" name="search" placeholder="Search Bulb" />
        </form> */}
        <button onClick={() => navigate('/new')}>Add</button>
      </search>
      <section>
        {bulbs.map((bulb) => (
          <Link key={bulb.id} to={bulb.id}>
            <BulbCard bulb={bulb} />
          </Link>
        ))}
      </section>
    </main>
  );
};
