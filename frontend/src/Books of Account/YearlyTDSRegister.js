// import React, { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button
// } from "@mui/material";

// function TDSMasterListing() {
//   const [startDate, setStartDate] = useState("2025-04-01");
//   const [endDate, setEndDate] = useState("2026-03-31");

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         background: "#f4f6fa", // SAME THEME
//         pt: 6
//       }}
//     >
//       <Box width={900} mx="auto">

//         {/* ================= TITLE ================= */}
//         <Typography
//           variant="h4"
//           fontWeight={700}
//           textAlign="center"
//           mb={4}
//         >
//           Period
//         </Typography>

//         {/* ================= PERIOD CARD ================= */}
//         <Paper
//           elevation={4}
//           sx={{
//             p: 4,
//             borderRadius: 2
//           }}
//         >
//           {/* Start Date */}
//           <Box
//             display="grid"
//             gridTemplateColumns="140px 1fr 50px"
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
//                 border: "1px solid #999",
//                 borderRadius: 1,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontWeight: "bold",
//                 cursor: "pointer"
//               }}
//             >
//               ?
//             </Box>
//           </Box>

//           {/* End Date */}
//           <Box
//             display="grid"
//             gridTemplateColumns="140px 1fr 50px"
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

//         {/* ================= FOOTER BUTTONS ================= */}
//         <Box
//           display="flex"
//           justifyContent="center"
//           gap={4}
//           mt={6}
//         >
//           <Button
//             variant="contained"
//             size="large"
//             sx={{
//               px: 5,
//               fontWeight: 600
//             }}
//           >
//             PRINT REPORT
//           </Button>

//           <Button
//             variant="contained"
//             color="error"
//             size="large"
//             sx={{
//               px: 5,
//               fontWeight: 600
//             }}
//           >
//             CLOSE
//           </Button>
//         </Box>

//       </Box>
//     </Box>
//   );
// }

// export default TDSMasterListing ;








































































import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid
} from "@mui/material";

import DateRangeIcon from "@mui/icons-material/DateRange";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import { useNavigate } from "react-router-dom";

export default function TDSMasterListing() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("2025-04-01");
  const [endDate, setEndDate] = useState("2026-03-31");

  const handlePrint = () => {
    navigate("/yearly-tds-register-print", {
      state: { startDate, endDate }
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
      <Box width={520}>

        {/* ===== TITLE ===== */}

        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          mb={2}
        >
          Yearly TDS Register
        </Typography>

        {/* ===== PERIOD CARD ===== */}

        <Paper elevation={5} sx={{ p: 2.5, borderRadius: 2.5 }}>
          <Box display="flex" alignItems="center" gap={1} mb={1.5}>
            <DateRangeIcon fontSize="small" color="primary" />
            <Typography fontWeight={600} fontSize={15}>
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
