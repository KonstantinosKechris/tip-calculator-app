import "./TipSelection.scss";

function TipSelection({
  tipButtons,
  selectedTip,
  setTipPercent,
  setSelectedTip,
}) {
  const handleClick = (tip) => {
    setTipPercent(tip);
    setSelectedTip(tip);
  };

  return (
    <div className="tip-selection">
      <h2>Select Tip %</h2>

      <div className="buttons-wrapper">
        {tipButtons.slice(0, 3).map((tip) => (
          <button
            key={tip}
            className={selectedTip === tip ? "active" : ""}
            onClick={() => handleClick(tip)}
          >
            {tip}%
          </button>
        ))}
      </div>

      <div className="buttons-wrapper">
        {tipButtons.slice(3).map((tip) => (
          <button
            key={tip}
            className={selectedTip === tip ? "active" : ""}
            onClick={() => handleClick(tip)}
          >
            {tip}%
          </button>
        ))}
      </div>
    </div>
  );
}

export default TipSelection;
