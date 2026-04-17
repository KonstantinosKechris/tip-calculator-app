import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import PersonIcon from "@mui/icons-material/Person";

function PeopleSection({ numberOfPeople, setNumberOfPeople }) {
  return (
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
  );
}

export default PeopleSection;
