// import React, { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   MenuItem,
//   RadioGroup,
//   FormControlLabel,
//   Radio
// } from "@mui/material";

// function TDSCertificate() {
//   const [startDate, setStartDate] = useState("2026-04-01");
//   const [endDate, setEndDate] = useState("2026-03-31");
//   const [party, setParty] = useState("");
//   const [showBooks, setShowBooks] = useState("no");

//   const cardStyle = {
//     p: 4,
//     borderRadius: 3,
//     backgroundColor: "#fff",
//     boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
//     mb: 4
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundColor: "#f4f6fa",
//         pt: 5,
//         pb: 6
//       }}
//     >
//       <Box sx={{ width: 920, mx: "auto" }}>

//         {/* ================= PAGE TITLE ================= */}
//         <Typography
//           variant="h4"
//           fontWeight={700}
//           textAlign="center"
//           mb={4}
//         >
//           Period
//         </Typography>

//         {/* ================= PERIOD CARD ================= */}
//         <Paper sx={cardStyle}>
//           <Box
//             display="grid"
//             gridTemplateColumns="180px 1fr 50px"
//             alignItems="center"
//             columnGap={2}
//             mb={3}
//           >
//             <Typography fontWeight={600}>
//               Start Date :
//             </Typography>

//             <TextField
//               type="date"
//               size="small"
//               value={startDate}
//               onChange={(e) => setStartDate(e.target.value)}
//               fullWidth
//             />

//             <Box
//               sx={{
//                 width: 36,
//                 height: 36,
//                 border: "1px solid #bdbdbd",
//                 borderRadius: 1,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontWeight: 700,
//                 color: "#1976d2",
//                 cursor: "pointer"
//               }}
//             >
//               ?
//             </Box>
//           </Box>

//           <Box
//             display="grid"
//             gridTemplateColumns="180px 1fr 50px"
//             alignItems="center"
//             columnGap={2}
//           >
//             <Typography fontWeight={600}>
//               End Date :
//             </Typography>

//             <TextField
//               type="date"
//               size="small"
//               value={endDate}
//               onChange={(e) => setEndDate(e.target.value)}
//               fullWidth
//             />

//             <Box />
//           </Box>
//         </Paper>

//         {/* ================= SHOW BOOKS CARD ================= */}
//         <Paper sx={cardStyle}>
//           <Typography fontWeight={700} mb={2}>
//             Show Books ?
//           </Typography>

//           <RadioGroup
//             row
//             value={showBooks}
//             onChange={(e) => setShowBooks(e.target.value)}
//           >
//             <FormControlLabel
//               value="yes"
//               control={<Radio />}
//               label="Yes"
//             />
//             <FormControlLabel
//               value="no"
//               control={<Radio />}
//               label="No"
//             />
//           </RadioGroup>
//         </Paper>

//         {/* ================= PARTY CARD ================= */}
//         <Paper sx={cardStyle}>
//           <Typography fontWeight={700} mb={2}>
//             Party
//           </Typography>

//           <TextField
//             select
//             size="small"
//             value={party}
//             onChange={(e) => setParty(e.target.value)}
//             fullWidth
//           >
//             <MenuItem value="">Select Party</MenuItem>
//             <MenuItem value="A S NIMBALKAR">A. S. NIMBALKAR</MenuItem>
//             <MenuItem value="RAJ TRADERS">RAJ TRADERS</MenuItem>
//             <MenuItem value="OM ENTERPRISES">OM ENTERPRISES</MenuItem>
//           </TextField>
//         </Paper>

//         {/* ================= FOOTER BUTTONS ================= */}
//         <Box
//           display="flex"
//           justifyContent="center"
//           gap={4}
//           mt={5}
//         >
//           <Button
//             variant="contained"
//             size="large"
//             sx={{
//               px: 6,
//               fontWeight: 600,
//               backgroundColor: "#1976d2",
//               boxShadow: "0 4px 10px rgba(25,118,210,0.4)"
//             }}
//           >
//             PRINT REPORT
//           </Button>

//           <Button
//             variant="contained"
//             size="large"
//             color="error"
//             sx={{
//               px: 6,
//               fontWeight: 600,
//               boxShadow: "0 4px 10px rgba(211,47,47,0.4)"
//             }}
//           >
//             CLOSE
//           </Button>
//         </Box>

//       </Box>
//     </Box>
//   );
// }

// export default TDSCertificate;



























































































































































import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  Grid
} from "@mui/material";

import DateRangeIcon from "@mui/icons-material/DateRange";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import { useNavigate } from "react-router-dom";

export default function TDSCertificate() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("2026-04-01");
  const [endDate, setEndDate] = useState("2026-03-31");
  const [party, setParty] = useState("");
  const [showBooks, setShowBooks] = useState("no");

  const handlePrint = () => {
    navigate("/tds-certificate-print", {
      state: { startDate, endDate, party, showBooks }
    });
  };

  const handleClose = () => navigate(-1);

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
      <Box width={540}>

        {/* ===== TITLE ===== */}

        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          mb={2}
        >
          TDS Certificate
        </Typography>

        {/* ===== PERIOD ===== */}

        <Paper elevation={5} sx={{ p: 2.5, borderRadius: 2.5, mb: 2.5 }}>
          <Box display="flex" alignItems="center" gap={1} mb={1.5}>
            <DateRangeIcon fontSize="small" color="primary" />
            <Typography fontWeight={700} fontSize={15}>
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

        {/* ===== SHOW BOOKS ===== */}

        <Paper elevation={5} sx={{ p: 2.5, borderRadius: 2.5, mb: 2.5 }}>
          <Typography fontWeight={600} fontSize={14} mb={1}>
            Show Books ?
          </Typography>

          <RadioGroup
            row
            value={showBooks}
            onChange={(e) => setShowBooks(e.target.value)}
          >
            <FormControlLabel value="yes" control={<Radio size="small" />} label="Yes" />
            <FormControlLabel value="no" control={<Radio size="small" />} label="No" />
          </RadioGroup>
        </Paper>

        {/* ===== PARTY ===== */}

        <Paper elevation={5} sx={{ p: 2.5, borderRadius: 2.5 }}>
          <Typography fontWeight={600} fontSize={14} mb={1}>
            Party
          </Typography>

          <TextField
            select
            size="small"
            fullWidth
            value={party}
            onChange={(e) => setParty(e.target.value)}
          >
            <MenuItem value="">Select Party</MenuItem>
            <MenuItem value="A S NIMBALKAR">A. S. NIMBALKAR</MenuItem>
            <MenuItem value="RAJ TRADERS">RAJ TRADERS</MenuItem>
            <MenuItem value="OM ENTERPRISES">OM ENTERPRISES</MenuItem>
          </TextField>
        </Paper>

        {/* ===== BUTTONS ===== */}

        <Box display="flex" justifyContent="center" gap={2.5} mt={3}>
          <Button
            variant="contained"
            size="medium"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            sx={{
              px: 3.5,
              py: 1,
              fontSize: 14,
              fontWeight: 600,
              borderRadius: 2,
              minWidth: 160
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
              px: 3.5,
              py: 1,
              fontSize: 14,
              fontWeight: 600,
              borderRadius: 2,
              minWidth: 130
            }}
          >
            Close
          </Button>
        </Box>

      </Box>
    </Box>
  );
}
