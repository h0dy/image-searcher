import Gallery from "./Gallery";
import SearchForm from "./SearchForm";
import ThemeToggle from "./ThemeToggle";

function App() {
  return (
    <main className="min-h-screen max-h-full bg-gray-100 dark:bg-gray-700 dark:text-gray-100 transition-colors font-mono">
      <div className="container mx-auto">
        <ThemeToggle />
        <SearchForm />
        <Gallery />
      </div>
    </main>
  );
}

export default App;
