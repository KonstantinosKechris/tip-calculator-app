import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import "./BillSection.scss";

function BillSection({ bill, setBill }) {
  return (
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
  );
}

export default BillSection;
