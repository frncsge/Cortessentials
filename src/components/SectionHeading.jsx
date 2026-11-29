function SectionHeading({ title, caption }) {
  return (
    <div className="px-page py-section">
      <h2 className="text-heading font-bold font-display">{title}</h2>
      <p>{caption}</p>
    </div>
  );
}

export default SectionHeading;
