function ServiceDetails({ service, onBack }) {
  return (
    <section>
      <button className="link-button" onClick={onBack}>← Back to services</button>
      <h1>{service.name}</h1>
      <p>{service.description}</p>

      <dl className="details">
        <dt>Service area</dt>
        <dd>{service.serviceArea}</dd>
        <dt>{service.contactType}</dt>
        <dd>{service.contact}</dd>
        <dt>Hours</dt>
        <dd>{service.hours}</dd>
        <dt>Source</dt>
        <dd>{service.source}</dd>
        <dt>Last verified</dt>
        <dd>{service.verifiedAt}</dd>
      </dl>

      <p className="note">Contacting this service is always your choice.</p>
    </section>
  );
}

export default ServiceDetails;