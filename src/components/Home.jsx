import { categories } from "../data/services";
import CategoryCard from "./CategoryCard";

function Home({ onStart, onSelectCategory }) {
  return (
    <section>
      <h1>Find support services, privately</h1>
      <p>
        Browse health, psychosocial, legal, and safety services. No account needed,
        and you never have to describe what happened.
      </p>
      <button className="btn" onClick={onStart}>Browse all services</button>

      <h2>Choose a category</h2>
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          name={category.name}
          description={category.description}
          onSelect={() => onSelectCategory(category.id)}
        />
      ))}
    </section>
  );
}

export default Home;