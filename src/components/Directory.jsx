import { useState } from "react";
import { categories, services } from "../data/services";
import ServiceCard from "./ServiceCard";

function Directory({ categoryId, onCategoryChange, onSelectService, onBack }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const results = services.filter(
    (s) =>
      s.status === "active" &&
      (categoryId === "all" || s.categoryId === categoryId) &&
      (s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
  );

  return (
    <section>
      <button className="link-button" onClick={onBack}>← Back</button>
      <h1>Services</h1>

      <label className="visually-hidden" htmlFor="search">Search services</label>
      <input
        id="search"
        className="search"
        type="search"
        placeholder="Search by name or description"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="chips">
        <button
          className={categoryId === "all" ? "chip active" : "chip"}
          onClick={() => onCategoryChange("all")}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={categoryId === c.id ? "chip active" : "chip"}
            onClick={() => onCategoryChange(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <p className="empty">No services found. Try a different search or category.</p>
      ) : (
        results.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            categoryName={categories.find((c) => c.id === service.categoryId).name}
            onSelect={() => onSelectService(service)}
          />
        ))
      )}
    </section>
  );
}

export default Directory;