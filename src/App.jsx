import { useState } from "react";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import PersonIcon from "@mui/icons-material/Person";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import "./App.css";

function App() {
  const [bill, setBill] = useState(0);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [amountPerPerson, setAmountPerPerson] = useState(0);
  const [tipPercent, setTipPercent] = useState(0);
  const [tipPerPerson, setTipPerPerson] = useState(0);
  const [selectedTip, setSelectedTip] = useState(null);
  const [customTip, setCustomTip] = useState("");

  const tipButtons = [5, 10, 15, 20, 25];
  const [buttonText, setButtonText] = useState("Calculate");

  const CalculateAmount = () => {
    if (buttonText === "Reset") {
      setNumberOfPeople(1);
      setBill(0);
      setAmountPerPerson(0);
      setTipPercent(0);
      setTipPerPerson(0);
      setSelectedTip(null);
      setButtonText("Calculate");
      return;
    }

    console.log("bill " + bill);
    console.log("People " + numberOfPeople);
    console.log("tip percernt " + tipPercent);

    const numericBill = Number(bill);

    if (Number.isNaN(numericBill) || numericBill <= 0) {
      setErrorText("Enter a valid value for bill");
      setOpenSnackbar(true);
      return;
    }

    const numericNumberOfPeople = Number(numberOfPeople);

    if (
      numberOfPeople.trim() === "" ||
      Number.isNaN(numericNumberOfPeople) ||
      numericNumberOfPeople <= 1
    ) {
      setErrorText("Enter a valid number of people");
      setOpenSnackbar(true);
      return;
    }

    let totalAmountPerPerson = bill / numberOfPeople;
    let tipPerPerson = (totalAmountPerPerson * tipPercent) / 100;
    setAmountPerPerson(totalAmountPerPerson);
    setTipPerPerson(tipPerPerson);
    setButtonText("Reset");
  };

  return (
    <>
      <h2 className="heading-text">SPLITTER</h2>

      <div className="main-wrapper">
        <div className="info-container">
          <div>
            <h2>Bill</h2>
            <div className="bill-text">
              <TextField
                fullWidth
                variant="outlined"
                value={bill}
                type="number"
                onChange={(e) => setBill(e.target.value)}
                inputProps={{
                  style: { textAlign: "right" },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoneyIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </div>
          </div>

          <div className="tip-selection">
            <h2>Select Tip %</h2>

            <div className="buttons-wrapper">
              {tipButtons.slice(0, 3).map((tip) => (
                <button
                  key={tip}
                  className={selectedTip === tip ? "active" : ""}
                  onClick={() => {
                    setTipPercent(tip);
                    setSelectedTip(tip);
                    setCustomTip("");
                  }}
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
                  onClick={() => {
                    setTipPercent(tip);
                    setSelectedTip(tip);
                    setCustomTip("");
                  }}
                >
                  {tip}%
                </button>
              ))}

              {/* <div className="custom-tip">
                <p
                  className={selectedTip === "custom" ? "active" : ""}
                  onClick={() => setSelectedTip("custom")}
                >
                  Custom
                </p>
                {selectedTip === "custom" && (
                  <TextField
                    fullWidth
                    variant="outlined"
                    type="number"
                    placeholder="Enter %"
                    value={customTip}
                    onChange={(e) => {
                      setCustomTip(e.target.value);
                      setTipPercent(Number(e.target.value));
                    }}
                    inputProps={{
                      style: { textAlign: "right" },
                      min: 0,
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          /* <PercentIcon /> 
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
              </div> */}
            </div>
          </div>

          <div className="number-people">
            <h2>Number of People</h2>
            <div className="people-text">
              <TextField
                fullWidth
                variant="outlined"
                value={numberOfPeople}
                onChange={(e) => setNumberOfPeople(e.target.value)}
                inputProps={{
                  style: { textAlign: "right" },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </div>
          </div>
        </div>

        <div className="tip-container">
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
            <button
              className="calculate-reset-button"
              onClick={CalculateAmount}
            >
              {buttonText}
            </button>
          </div>
        </div>
      </div>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity="error"
          variant="filled"
        >
          {errorText}
        </Alert>
      </Snackbar>
    </>
  );
}

export default App;
