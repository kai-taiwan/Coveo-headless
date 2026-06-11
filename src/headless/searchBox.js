import { buildSearchBox } from '@coveo/headless';
import { engine } from './engine';

export const searchBox = buildSearchBox(engine, {
  options: {
    numberOfSuggestions: 5,
  },
});