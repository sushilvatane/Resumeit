function Designwin({ onBack }) {
  return (
    <>
      <nav className="editor-nav">
        <button onClick={onBack}>← Back</button>
        {/* other editor nav shortcuts */}
      </nav>
      <div className="editor-content">
        {/* resume editor UI */}
      </div>
    </>
  );
}

export default Designwin;