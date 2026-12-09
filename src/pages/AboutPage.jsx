function AboutPage() {
    return (
      <div>
        <h2>About This App</h2>
        <p>
          This todo app lets you add, complete, edit, sort, and filter your
          tasks, with everything saved to a server so your list is there
          whenever you log back in.
        </p>
        <h3>Features</h3>
        <ul>
          <li>Create, edit, and complete todos</li>
          <li>Sort by creation date or title</li>
          <li>Debounced search filtering</li>
          <li>Status filtering and pagination saved in the URL</li>
          <li>Secure, session-based login</li>
        </ul>
        <h3>Built With</h3>
        <ul>
          <li>React</li>
          <li>React Router</li>
          <li>Vite</li>
        </ul>
      </div>
    );
  }
  
  export default AboutPage;