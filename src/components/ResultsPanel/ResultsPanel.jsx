import "./ResultsPanel.scss";

function ResultsPanel({
  tipPerPerson,
  amountPerPerson,
  onCalculate,
  buttonText,
}) {
  return (
    <div className="tip-wrapper">
      <div className="tip-amount">
        <div className="tip-amount-wording">
          <div className="info">
            <h3>Tip Amount</h3>
            <p>/ person</p>
          </div>
          <div className="text">${tipPerPerson}</div>
        </div>
      </div>

      <div className="total-amount">
        <div className="total-amount-wording">
          <div className="info">
            <h3>Total</h3>
            <p>/ person</p>
          </div>
          <div className="text">${amountPerPerson}</div>
        </div>
      </div>

      <div className="calc-reset-btn-wrapper">
        <button className="calculate-reset-button" onClick={onCalculate}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default ResultsPanel;
