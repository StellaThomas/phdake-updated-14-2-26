import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
  Checkbox,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  Divider
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import EventIcon from "@mui/icons-material/Event";

import { useNavigate } from "react-router-dom";

/* publications come from props — no hardcode */
export default function SalesPublicationSummary({ publications = [] }) {
  const navigate = useNavigate();

  const [mode, setMode] = useState("month");

  const [showPub, setShowPub] = useState(false);
  const [showPeriod, setShowPeriod] = useState(false);

  const [selectedPubs, setSelectedPubs] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const togglePub = (name) => {
    setSelectedPubs((prev) =>
      prev.includes(name)
        ? prev.filter((x) => x !== name)
        : [...prev, name]
    );
  };

  /* ================= UI ================= */

  return (
    <Box sx={{ p: 3 }}>

      {/* HEADER */}

      <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
        <Typography variant="h5" fontWeight={800}>
          Sales Publicationwise Summary
        </Typography>
      </Paper>

      <Grid container spacing={3}>

        {/* LEFT BUTTONS */}

        <Grid item xs={12} md={4}>
          <Stack spacing={3}>

            <Button
              variant="outlined"
              startIcon={<MenuBookIcon />}
              onClick={() => setShowPub((s) => !s)}
              sx={{ justifyContent: "flex-start", py: 2, borderRadius: 3, fontWeight: 700 }}
            >
              PUBLICATION
            </Button>

            <Button
              variant="outlined"
              startIcon={<EventIcon />}
              onClick={() => setShowPeriod((s) => !s)}
              sx={{ justifyContent: "flex-start", py: 2, borderRadius: 3, fontWeight: 700 }}
            >
              PERIOD
            </Button>

          </Stack>
        </Grid>

        {/* RIGHT PANEL */}

        <Grid item xs={12} md={8}>
          <Paper sx={{ borderRadius: 3, p: 3 }}>

            {/* ALWAYS VISIBLE CARDS */}

            <Grid container spacing={3}>

              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Typography fontWeight={700} mb={2}>
                      Report Mode
                    </Typography>

                    <RadioGroup
                      value={mode}
                      onChange={(e) => setMode(e.target.value)}
                    >
                      <FormControlLabel value="date" control={<Radio />} label="Datewise" />
                      <FormControlLabel value="month" control={<Radio />} label="Monthwise" />
                    </RadioGroup>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Typography fontWeight={700} mb={2}>
                      Selected Filters
                    </Typography>

                    <Chip label={mode} color="primary" />

                    {selectedPubs.length > 0 && (
                      <Chip label={`${selectedPubs.length} pubs`} sx={{ ml: 1 }} />
                    )}
                  </CardContent>
                </Card>
              </Grid>

            </Grid>

            {/* ===== PUBLICATION SECTION ===== */}

            {showPub && (
              <>
                <Divider sx={{ my: 3 }} />

                <Card sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Typography fontWeight={700} mb={2}>
                      Select Publications
                    </Typography>

                    <Paper variant="outlined" sx={{ maxHeight: 260, overflow: "auto" }}>
                      <List>
                        {publications.map((p) => (
                          <ListItemButton key={p} onClick={() => togglePub(p)}>
                            <ListItemIcon>
                              <Checkbox checked={selectedPubs.includes(p)} />
                            </ListItemIcon>
                            <ListItemText primary={p} />
                          </ListItemButton>
                        ))}
                      </List>
                    </Paper>
                  </CardContent>
                </Card>
              </>
            )}

            {/* ===== PERIOD SECTION ===== */}

            {showPeriod && (
              <>
                <Divider sx={{ my: 3 }} />

                <Card sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Typography fontWeight={700} mb={2}>
                      Select Period
                    </Typography>

                    <Stack spacing={2}>
                      <TextField
                        label="Start Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />

                      <TextField
                        label="End Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </>
            )}

            {/* ACTION BUTTONS */}

            <Divider sx={{ my: 3 }} />

            <Box display="flex" justifyContent="center" gap={4}>
            <Button
  variant="contained"
  startIcon={<PrintIcon />}
  sx={{ px: 6 }}
  onClick={() => navigate("/sales-publication-summary-print")}
>
  Print
</Button>
              <Button
                variant="contained"
                color="error"
                startIcon={<CloseIcon />}
                onClick={() => navigate(-1)}
                sx={{ px: 6 }}
              >
                Close
              </Button>
            </Box>

          </Paper>
        </Grid>

      </Grid>
    </Box>
  );
}
