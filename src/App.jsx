import { useState } from "react";
import "./App.css";
import BillSection from "./components/BillSection/BillSection";
import TipSelection from "./components/TipSelection/TipSelection";
import InfoMessage from "./components/InfoMessage/InfoMessage";
import PeopleSection from "./components/PeopleSection/PeopleSection";
import ResultsPanel from "./components/ResultsPanel/ResultsPanel";
import "./App.scss";

function App() {
  const [bill, setBill] = useState(0);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [amountPerPerson, setAmountPerPerson] = useState(0);
  const [tipPercent, setTipPercent] = useState(0);
  const [tipPerPerson, setTipPerPerson] = useState(0);
  const [selectedTip, setSelectedTip] = useState(null);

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
    totalAmountPerPerson += tipPerPerson;
    totalAmountPerPerson = Number(totalAmountPerPerson.toFixed(2));
    tipPerPerson = Number(tipPerPerson.toFixed(2));
    setAmountPerPerson(totalAmountPerPerson);
    setTipPerPerson(tipPerPerson);
    setButtonText("Reset");
  };

  return (
    <>
      <h2 className="heading-text">TIP SPLITTER</h2>

      <div className="main-wrapper">
        <div className="info-container">
          <BillSection bill={bill} setBill={setBill} />

          <TipSelection
            tipButtons={tipButtons}
            selectedTip={selectedTip}
            setTipPercent={setTipPercent}
            setSelectedTip={setSelectedTip}
          />

          <PeopleSection
            numberOfPeople={numberOfPeople}
            setNumberOfPeople={setNumberOfPeople}
          />
        </div>

        <div className="tip-container">
          <ResultsPanel
            tipPerPerson={tipPerPerson}
            amountPerPerson={amountPerPerson}
            buttonText={buttonText}
            onCalculate={CalculateAmount}
          />
        </div>
      </div>

      <InfoMessage
        openSnackbar={openSnackbar}
        errorText={errorText}
        setOpenSnackbar={setOpenSnackbar}
      />
    </>
  );
}

export default App;
