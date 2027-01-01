import { apps, websites } from "./content";

function StoreLink({ href, store, app }) {
  return (
    <a className="store-link" href={href} aria-label={`${app} on ${store}`}>
      {store}
    </a>
  );
}

function App() {
  return (
    <div className="page">
      <header className="intro">
        <img
          className="avatar"
          src="https://avatars.githubusercontent.com/hamdiituu?size=160"
          alt=""
          width="72"
          height="72"
        />
        <div>
          <h1>Hamdi Tuğ</h1>
          <p>I build mobile apps and web products.</p>
        </div>
      </header>

      <main>
        <section aria-labelledby="apps">
          <h2 id="apps">Mobile apps</h2>
          <ul className="list">
            {apps.map((app) => (
              <li key={app.name} className="app">
                <img className="app-icon" src={app.icon} alt="" width="56" height="56" />
                <div className="app-text">
                  <h3>{app.name}</h3>
                  <p>{app.description}</p>
                </div>
                <div className="stores">
                  <StoreLink href={app.appStore} store="App Store" app={app.name} />
                  {app.googlePlay && (
                    <StoreLink href={app.googlePlay} store="Google Play" app={app.name} />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="websites">
          <h2 id="websites">Websites</h2>
          <ul className="sites">
            {websites.map((site) => (
              <li key={site.name}>
                <a className="site" href={site.href}>
                  <img
                    src={site.preview}
                    alt={`Home page of ${site.name}`}
                    width="1280"
                    height="800"
                    loading="lazy"
                  />
                  <h3>{site.name}</h3>
                </a>
                <p>{site.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <a href="https://github.com/hamdiituu">GitHub</a>
      </footer>
    </div>
  );
}

export default App;
