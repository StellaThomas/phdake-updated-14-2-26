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
  Stack
} from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

export default function BookPurchaseReport({
  bookGroups = [],
  books = []
}) {
  /* ================= STATE ================= */

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [partyMode, setPartyMode] = useState("all");
  const [bookStandard, setBookStandard] = useState("all");
  const [bookGroupMode, setBookGroupMode] = useState("all");

  const [groups, setGroups] = useState(
    Object.fromEntries(bookGroups.map(g => [g, false]))
  );

  const [district, setDistrict] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  const toggleGroup = (key) => {
    setGroups(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePrint = () => {
    console.log({
      startDate,
      endDate,
      partyMode,
      bookStandard,
      bookGroupMode,
      groups,
      district,
      selectedBook
    });
    alert("Parameters logged in console");
  };

  /* ================= COMMON CARD STYLE ================= */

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

        {/* TITLE */}

        <Typography variant="h5" fontWeight={600} mb={2}>
          Book Purchase Report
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

        {/* PARTY + STANDARD */}

        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Paper sx={card}>
              <Typography fontWeight={600}>Party</Typography>
              <RadioGroup
                size="small"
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
              <Typography fontWeight={600}>Book Standard</Typography>
              <RadioGroup
                value={bookStandard}
                onChange={e => setBookStandard(e.target.value)}
              >
                <FormControlLabel value="all" control={<Radio size="small"/>} label="All" />
                <FormControlLabel value="selected" control={<Radio size="small"/>} label="Selected" />
              </RadioGroup>
            </Paper>
          </Grid>
        </Grid>

        {/* BOOK GROUP */}

        <Paper sx={card}>
          <Typography fontWeight={600}>Book Group</Typography>

          <RadioGroup
            row
            value={bookGroupMode}
            onChange={e => setBookGroupMode(e.target.value)}
          >
            <FormControlLabel value="all" control={<Radio size="small"/>} label="All" />
            <FormControlLabel value="selected" control={<Radio size="small"/>} label="Selected" />
          </RadioGroup>

          <FormGroup row>
            {bookGroups.map(g => (
              <FormControlLabel
                key={g}
                control={
                  <Checkbox
                    size="small"
                    checked={groups[g] || false}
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

          <List sx={{ maxHeight: 160, overflow: "auto", border: "1px solid #e0e0e0", borderRadius: 2 }}>
            {books.map(b => (
              <ListItemButton
                key={b.code}
                dense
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
            onClick={handlePrint}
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
    </Box>
  );
}
