export default function Layout({ children }) {
  return (
    <div className="pokemon-db-shell">
      <header className="pokemon-db-header">
        <img
          className="banner-left"
          src="https://img.pokemondb.net/sprites/home/normal/scizor.png"
          alt="Scizor"
        />

        <div className="pokemon-db-logo">Pokémon Database</div>

        <img
          className="banner-right"
          src="https://img.pokemondb.net/sprites/home/normal/zeraora.png"
          alt="Zeraora"
        />
      </header>

      <nav className="pokemon-db-nav">
        <span>Pokémon data</span>
        <span>Game mechanics</span>
        <span>Pokémon games</span>
        <span>Community/Other</span>
        <input placeholder="Search" />
      </nav>

      {children}
    </div>
  );
}