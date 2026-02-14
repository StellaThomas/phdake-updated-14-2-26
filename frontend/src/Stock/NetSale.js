import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  FormGroup,
  Button,
  List,
  ListItemButton,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack
} from "@mui/material";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

export default function NetSale({ bookGroups = [], books = [] }) {

  /* ================= STATE ================= */

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [partyMode, setPartyMode] = useState("all");
  const [bookGroupMode, setBookGroupMode] = useState("all");

  const [groups, setGroups] = useState(
    Object.fromEntries(bookGroups.map(g => [g, false]))
  );

  const [district, setDistrict] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  /* ===== popup flow ===== */

  const [step, setStep] = useState(0);
  const openPopup = () => setStep(1);
  const next = () => setStep(s => s + 1);
  const closeAll = () => setStep(0);

  const toggleGroup = (g) =>
    setGroups(prev => ({ ...prev, [g]: !prev[g] }));

  const card = {
    p: 2,
    borderRadius: 3,
    mb: 2,
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
  };

  /* ================= UI ================= */

  return (
    <Box sx={{ minHeight: "100vh", background: "#eef2f6", pt: 4 }}>
      <Box width={720} mx="auto">

        <Typography variant="h5" fontWeight={600} mb={2}>
          Net Sale Report
        </Typography>

        {/* PERIOD */}

        <Paper sx={card}>
          <Typography fontWeight={600} mb={1}>Period</Typography>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                label="Start Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={6}>
              <TextField
                label="End Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* PARTY + GROUP MODE */}

        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Paper sx={card}>
              <Typography fontWeight={600}>Party</Typography>
              <RadioGroup
                value={partyMode}
                onChange={e => setPartyMode(e.target.value)}
              >
                <FormControlLabel value="all" control={<Radio size="small"/>} label="All" />
                <FormControlLabel value="selected" control={<Radio size="small"/>} label="Selected" />
              </RadioGroup>
            </Paper>
          </Grid>

          <Grid item xs={6}>
            <Paper sx={card}>
              <Typography fontWeight={600}>Book Group Mode</Typography>
              <RadioGroup
                value={bookGroupMode}
                onChange={e => setBookGroupMode(e.target.value)}
              >
                <FormControlLabel value="all" control={<Radio size="small"/>} label="All" />
                <FormControlLabel value="selected" control={<Radio size="small"/>} label="Selected" />
              </RadioGroup>
            </Paper>
          </Grid>
        </Grid>

        {/* GROUP CHECKS */}

        <Paper sx={card}>
          <Typography fontWeight={600} mb={1}>Book Groups</Typography>
          <FormGroup row>
            {bookGroups.map(g => (
              <FormControlLabel
                key={g}
                control={
                  <Checkbox
                    size="small"
                    checked={groups[g]}
                    onChange={() => toggleGroup(g)}
                  />
                }
                label={g}
              />
            ))}
          </FormGroup>
        </Paper>

        {/* DISTRICT */}

        <Paper sx={card}>
          <Typography fontWeight={600} mb={1}>District</Typography>
          <TextField
            size="small"
            fullWidth
            value={district}
            onChange={e => setDistrict(e.target.value)}
          />
        </Paper>

        {/* BOOK LIST */}

        <Paper sx={card}>
          <Typography fontWeight={600} mb={1}>Book</Typography>

          <List sx={{
            maxHeight: 160,
            overflow: "auto",
            border: "1px solid #e0e0e0",
            borderRadius: 2
          }}>
            {books.map(b => (
              <ListItemButton
                dense
                key={b.code}
                selected={selectedBook?.code === b.code}
                onClick={() => setSelectedBook(b)}
              >
                <ListItemText primary={`${b.code} — ${b.name}`} />
              </ListItemButton>
            ))}
          </List>
        </Paper>

        {/* BUTTONS */}

        <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
          <Button
            variant="contained"
            startIcon={<PrintIcon />}
            onClick={openPopup}
            sx={{ px: 3.5, fontWeight: 600 }}
          >
            Print
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon />}
            sx={{ px: 3.5, fontWeight: 600 }}
          >
            Close
          </Button>
        </Stack>

      </Box>

      {/* POPUPS */}

      <ConfirmDialog open={step === 1} text="Include Sales Return?" onYes={next} onNo={next}/>
      <ConfirmDialog open={step === 2} text="Print Authors Name?" onYes={next} onNo={next}/>
      <ConfirmDialog open={step === 3} text="Only Royalty Books?" onYes={closeAll} onNo={closeAll}/>
    </Box>
  );
}

/* ================= POPUP ================= */

function ConfirmDialog({ open, text, onYes, onNo }) {
  return (
    <Dialog open={open} maxWidth="xs" fullWidth>
      <DialogTitle>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <HelpOutlineIcon color="primary"/>
          <Typography fontWeight={600}>{text}</Typography>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Typography color="text.secondary">
          Please confirm.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
        <Button variant="contained" onClick={onYes} sx={{ px: 3 }}>
          Yes
        </Button>
        <Button variant="outlined" onClick={onNo} sx={{ px: 3 }}>
          No
        </Button>
      </DialogActions>
    </Dialog>
  );
}
