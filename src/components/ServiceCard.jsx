function ServiceCard({ service, categoryName, onSelect }) {
  return (
    <button className="service-card" onClick={onSelect}>
      <span className="tag">{categoryName}</span>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <small>Verified: {service.verifiedAt}</small>
    </button>
  );
}

export default ServiceCard;