import {useEffect, useState} from 'react';
import {
  loadSearchActions,
  loadSearchAnalyticsActions,
  loadQueryActions,
  loadAdvancedSearchQueryActions,
} from '@coveo/headless';
import {engine} from '../headless/engine';
import {resultList} from '../headless/resultList';
import '../styles/SearchPage.css';
import { Link } from 'react-router-dom';
import { searchBox } from '../headless/searchBox';
import {generatedAnswer} from '../headless/generatedAnswer';
import Layout from '../components/Layout';

export default function SearchPage() {
const [nameFilter, setNameFilter] = useState('');
const [selectedType, setSelectedType] = useState('');
const [selectedGeneration, setSelectedGeneration] = useState('');
const [results, setResults] = useState(resultList.state.results);
const { executeSearch } = loadSearchActions(engine);
const { logSearchboxSubmit } = loadSearchAnalyticsActions(engine);
const { updateQuery } = loadQueryActions(engine);
const [isTypeaheadOpen, setIsTypeaheadOpen] = useState(false);

const executePokemonSearch = (name, type, generation) => {
  engine.dispatch(updateQuery({ q: name || '' }));

  engine.dispatch(
    updateAdvancedSearchQueries({
      aq: buildAq(type, generation),
    })
  );

  engine.dispatch(executeSearch(logSearchboxSubmit()));
};

const runSearch = (value) => {
  setNameFilter(value);
  setIsTypeaheadOpen(false);
  setSuggestions([]);

  executePokemonSearch(value, selectedType, selectedGeneration);
};

const [suggestions, setSuggestions] = useState([]);
const updateTypeahead = (value) => {
  setNameFilter(value);
  searchBox.updateText(value);
  setSuggestions(searchBox.state.suggestions);
};
const [answerState, setAnswerState] = useState( generatedAnswer.state );
const { updateAdvancedSearchQueries } =   loadAdvancedSearchQueryActions(engine);
const buildAq = (type, generation) => {
  const filters = [];

  if (type) {
    filters.push(`@pokemon_type=="${type}"`);
  }

  if (generation) {
    filters.push(`@pokemon_generation=="${generation}"`);
  }

  return filters.join(' ');
};
useEffect(() => {
  const unsubscribe = generatedAnswer.subscribe(() => {

    setAnswerState({...generatedAnswer.state});
  });

  return unsubscribe;
}, []);
useEffect(() => {
  const unsubscribe = resultList.subscribe(() => {
    setResults([...resultList.state.results]);
  });

  return unsubscribe;
}, []);
useEffect(() => {
  const unsubscribe = searchBox.subscribe(() => {

    setSuggestions([...searchBox.state.suggestions]);
  });

  return unsubscribe;
}, []);

  return (
   <Layout>
   <div className="pokemon-db-shell">
	<main className="pokemon-db-card">
      <h1>Kai Pokemon Pokedex</h1>

      <p>
        This is a full list of every Pokemon, along with their main stats.
      </p>

      <div className="pokedex-filters">
        <label className="filter-field">
  Name:
  <input
    className="name-search-input"
    type="text"
    value={nameFilter}
    onChange={(event) => {
  const value = event.target.value;

  setNameFilter(value);
  searchBox.updateText(value);

  if (value.length >= 1) {
    setIsTypeaheadOpen(true);
    searchBox.showSuggestions();
  } else {
    setIsTypeaheadOpen(false);
    setSuggestions([]);

    executePokemonSearch('', selectedType, selectedGeneration);
  }
}}

    onKeyDown={(event) => {
  if (event.key === 'Enter') {
    runSearch(event.currentTarget.value);
  }
}}
  />

  {isTypeaheadOpen && suggestions.length > 0 && (
    <div className="typeahead">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion.rawValue}
          type="button"
          onMouseDown={(event) => {
            event.preventDefault();
            runSearch(suggestion.rawValue);
            setIsTypeaheadOpen(false);
            setSuggestions([]);
          }}
        >
          {suggestion.rawValue}
        </button>
      ))}
    </div>
  )}
</label>

        <label>
          Type:
<select
  value={selectedType}
  onChange={(event) => {
    const type = event.target.value;
    setSelectedType(type);

    executePokemonSearch(nameFilter, type, selectedGeneration);
  }}
>
  <option value="">- All -</option>
  <option value="Grass">Grass</option>
  <option value="Poison">Poison</option>
  <option value="Fire">Fire</option>
  <option value="Water">Water</option>
  <option value="Electric">Electric</option>
  <option value="Dragon">Dragon</option>
  <option value="Ghost">Ghost</option>
  <option value="Psychic">Psychic</option>
</select>
        </label>
		<label>
  Generation:

  <select
  value={selectedGeneration}
  onChange={(event) => {
    const generation = event.target.value;
    setSelectedGeneration(generation);

    executePokemonSearch(nameFilter, selectedType, generation);
  }}
>
    <option value="">- All -</option>
    <option value="Generation 1">Generation 1</option>
    <option value="Generation 2">Generation 2</option>
    <option value="Generation 3">Generation 3</option>
    <option value="Generation 4">Generation 4</option>
    <option value="Generation 5">Generation 5</option>
    <option value="Generation 6">Generation 6</option>
    <option value="Generation 7">Generation 7</option>
    <option value="Generation 8">Generation 8</option>
    <option value="Generation 9">Generation 9</option>
  </select>
</label>
      </div>
{answerState.answer && (
  <div className="rga-panel">
    <h2>AI Answer</h2>

    <div
      dangerouslySetInnerHTML={{
        __html: answerState.answer,
      }}
    />
  </div>
)}

<table className="pokedex-table">
  <thead>
    <tr>
      <th>#</th>
	  <th></th>
      <th>Pokemon</th>
      <th>Type</th>
      <th>Generation</th>
    </tr>
  </thead>

<tbody>
  {results.map((result, index) => {
 
    return (
      <tr key={result.uniqueId || index}>
        <td>{index + 1}</td>
	    <td>
  <Link to={`/pokemon/${result.raw?.filename}`}>
    {result.raw?.pokemon_image && (
      <img
        className="pokemon-thumb"
        src={result.raw.pokemon_image}
        alt={result.raw?.filename}
      />
    )}
  </Link>
</td>
        <td>
  <Link
    className="pokemon-name-link"
    to={`/pokemon/${result.raw?.filename}`}
  >
    {result.raw?.filename}
  </Link>
</td>
        <td>
        {result.raw?.pokemon_type?.map((type) => (
          <span
            key={type}
            className={`type-badge type-${type.toLowerCase()}`}
          >
            {type}
          </span>
        ))}
      </td>
        <td>{result.raw?.pokemon_generation}</td>
      </tr>
    );
  })}
</tbody>
</table>
    </main>
</div>
</Layout>
  );
}