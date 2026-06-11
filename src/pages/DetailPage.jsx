import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  loadSearchActions,
  loadSearchAnalyticsActions,
} from '@coveo/headless';
import { engine } from '../headless/engine';
import { detailSearchBox } from '../headless/detailSearchBox';
import Layout from '../components/Layout';

export default function DetailPage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  const { executeSearch } = loadSearchActions(engine);
  const { logInterfaceLoad } = loadSearchAnalyticsActions(engine);

  useEffect(() => {
    const runSearch = async () => {
      detailSearchBox.updateText(name);

      const action = await engine.dispatch(
        executeSearch(logInterfaceLoad())
      );

      const matchingResult = action.payload.response.results.find(
		(result) => result.raw.filename === name
	  );

	  if (matchingResult) {
		setPokemon(matchingResult.raw);
	  } else {
		setPokemon(null);
	  }
    };

    runSearch();
  }, [name]);

  return (
	<Layout>
    <div className="pokemon-db-shell">
      <main className="pokemon-db-card">
        <Link to="/">← Back to Pokédex</Link>

        <h1 className="detail-title">{name.charAt(0).toUpperCase() + name.slice(1)}</h1>
		<div className="detail-tabs">
		  <span>Contents</span>
		  <span>Info</span>
		  <span>Base stats</span>
		  <span>Evolution chart</span>
		  <span>Pokédex entries</span>
		  <span>Moves learned</span>
		</div>
        <div className="detail-layout">
          <div className="detail-image">
            {pokemon?.pokemon_image && (
              <img src={pokemon.pokemon_image} alt={name} />
            )}
          </div>

          <div className="detail-info">
            <h2>Pokédex Data</h2>

            <table>
              <tbody>
                <tr>
                  <td>Name</td>
                  <td>{name}</td>
                </tr>

                <tr>
                  <td>Type</td>
                  <td>
                    {pokemon?.pokemon_type?.map((type) => (
                      <span
                        key={type}
                        className={`type ${type.toLowerCase()}`}
                      >
                        {type}
                      </span>
                    ))}
                  </td>
                </tr>

                <tr>
                  <td>Generation</td>
                  <td>{pokemon?.pokemon_generation || 'Unknown'}</td>
                </tr>

                <tr>
                  <td>Source</td>
                  <td>
                    {pokemon?.clickableuri && (
                      <a
                        href={pokemon.clickableuri}
                        target="_blank"
                        rel="noreferrer"
                      >
                        PokémonDB
                      </a>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
	</Layout>
  );
}