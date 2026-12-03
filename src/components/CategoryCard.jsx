function CategoryCard({ name, description, onSelect }) {
  return (
    <button className="category-card" onClick={onSelect}>
      <h3>{name}</h3>
      <p>{description}</p>
    </button>
  );
}

export default CategoryCard;