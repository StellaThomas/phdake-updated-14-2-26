


// import React, { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Radio,
//   RadioGroup,
//   FormControlLabel,
//   Button,
//   Select,
//   MenuItem
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// function SalesChallanRegister() {
//   const navigate = useNavigate();

//   const [startDate, setStartDate] = useState("2026-04-01");
//   const [endDate, setEndDate] = useState("2026-03-31");
//   const [showBooks, setShowBooks] = useState("no");
//   const [party, setParty] = useState("");

//   const handlePrint = () => {
//     navigate("/challan-register-print", {
//       state: { startDate, endDate, showBooks, party }
//     });
//   };

//   const handleClose = () => {
//     setParty("");
//     setShowBooks("no");
//   };

//   return (
//     <Box sx={{
//       minHeight: "100vh",
//       background: "#f4f6fa",
//       display: "flex",
//       justifyContent: "center",
//       pt: 6
//     }}>
//       <Box width={820}>

//         <Typography variant="h4" fontWeight={700} textAlign="center" mb={3}>
//           Period
//         </Typography>

//         {/* PERIOD */}
//         <Paper elevation={4} sx={{ p: 4, mb: 4 }}>
//           <Box display="grid" gridTemplateColumns="140px 1fr" mb={3} gap={2}>
//             <Typography fontWeight={600}>Start Date :</Typography>
//             <TextField type="date" size="small"
//               value={startDate}
//               onChange={e => setStartDate(e.target.value)}
//             />
//           </Box>

//           <Box display="grid" gridTemplateColumns="140px 1fr" gap={2}>
//             <Typography fontWeight={600}>End Date :</Typography>
//             <TextField type="date" size="small"
//               value={endDate}
//               onChange={e => setEndDate(e.target.value)}
//             />
//           </Box>
//         </Paper>

//         {/* SHOW BOOKS */}
//         <Paper elevation={4} sx={{ p: 4, mb: 4 }}>
//           <Typography fontWeight={700} mb={1}>
//             Show Books ?
//           </Typography>

//           <RadioGroup row value={showBooks}
//             onChange={e => setShowBooks(e.target.value)}
//           >
//             <FormControlLabel value="yes" control={<Radio />} label="Yes" />
//             <FormControlLabel value="no" control={<Radio />} label="No" />
//           </RadioGroup>
//         </Paper>

//         {/* PARTY */}
//         <Paper elevation={4} sx={{ p: 4 }}>
//           <Typography fontWeight={700} mb={1}>
//             Party
//           </Typography>

//           <Select value={party}
//             onChange={e => setParty(e.target.value)}
//             fullWidth size="small" displayEmpty
//           >
//             <MenuItem value="">Select Party</MenuItem>
//             <MenuItem value="p1">Party 1</MenuItem>
//             <MenuItem value="p2">Party 2</MenuItem>
//           </Select>
//         </Paper>

//         {/* BUTTONS */}
//         <Box display="flex" justifyContent="center" gap={4} mt={6}>
//           <Button variant="contained" size="large" onClick={handlePrint}>
//             Print Report
//           </Button>

//           <Button variant="contained" color="error" size="large" onClick={handleClose}>
//             Close
//           </Button>
//         </Box>

//       </Box>
//     </Box>
//   );
// }

// export default SalesChallanRegister;











































































































import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  Button,
  Select,
  MenuItem,
  Grid
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import DateRangeIcon from "@mui/icons-material/DateRange";
import PeopleIcon from "@mui/icons-material/People";

import { useNavigate } from "react-router-dom";

export default function SalesChallanRegister() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("2026-04-01");
  const [endDate, setEndDate] = useState("2026-03-31");
  const [showBooks, setShowBooks] = useState("no");
  const [party, setParty] = useState("");

  const handlePrint = () => {
    navigate("/challan-register-print", {
      state: { startDate, endDate, showBooks, party }
    });
  };

  const handleClose = () => {
    setParty("");
    setShowBooks("no");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#eef2f7,#e3e8f0)",
        display: "flex",
        justifyContent: "center",
        pt: 4
      }}
    >
      <Box width={720}>

        {/* ===== TITLE ===== */}

        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          mb={2}
        >
          Sales Challan Register
        </Typography>

        {/* ================= PERIOD ================= */}

        <Paper
          elevation={4}
          sx={{
            p: 2.2,
            mb: 2,
            borderRadius: 2.5
          }}
        >
          <Box display="flex" alignItems="center" gap={1} mb={1.5}>
            <DateRangeIcon fontSize="small" color="primary" />
            <Typography fontWeight={600} fontSize={16}>
              Period
            </Typography>
          </Box>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                label="Start Date"
                type="date"
                size="small"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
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
                onChange={(e) => setEndDate(e.target.value)}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* ================= SHOW BOOKS ================= */}

        <Paper
          elevation={4}
          sx={{
            p: 2.2,
            mb: 2,
            borderRadius: 2.5
          }}
        >
          <Typography fontWeight={600} fontSize={16} mb={0.5}>
            Show Books ?
          </Typography>

          <RadioGroup
            row
            value={showBooks}
            onChange={(e) => setShowBooks(e.target.value)}
          >
            <FormControlLabel
              value="yes"
              control={<Radio size="small" />}
              label="Yes"
            />
            <FormControlLabel
              value="no"
              control={<Radio size="small" />}
              label="No"
            />
          </RadioGroup>
        </Paper>

        {/* ================= PARTY ================= */}

        <Paper
          elevation={4}
          sx={{
            p: 2.2,
            borderRadius: 2.5
          }}
        >
          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <PeopleIcon fontSize="small" color="primary" />
            <Typography fontWeight={600} fontSize={16}>
              Party
            </Typography>
          </Box>

          <Select
            value={party}
            onChange={(e) => setParty(e.target.value)}
            fullWidth
            size="small"
            displayEmpty
          >
            <MenuItem value="">Select Party</MenuItem>
            <MenuItem value="p1">Party 1</MenuItem>
            <MenuItem value="p2">Party 2</MenuItem>
          </Select>
        </Paper>

        {/* ================= BUTTONS ================= */}

        <Box
          display="flex"
          justifyContent="center"
          gap={3}
          mt={3.5}
        >
          <Button
            variant="contained"
            size="medium"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            sx={{
              px: 4,
              py: 1,
              fontWeight: 500,
              fontSize: 14,
              borderRadius: 2,
              minWidth: 170
            }}
          >
            Print Report
          </Button>

          <Button
            variant="contained"
            color="error"
            size="medium"
            startIcon={<CloseIcon />}
            onClick={handleClose}
            sx={{
              px: 4,
              py: 1,
              fontWeight: 500,
              fontSize: 14,
              borderRadius: 2,
              minWidth: 140
            }}
          >
            Close
          </Button>
        </Box>

      </Box>
    </Box>
  );
}
