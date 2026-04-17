import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

function InfoMessage({ openSnackbar, setOpenSnackbar, errorText }) {
  return (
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
  );
}

export default InfoMessage;
