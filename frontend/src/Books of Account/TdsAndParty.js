// import React, { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button
// } from "@mui/material";

// function TdsAndParty() {
//   const [startDate, setStartDate] = useState("2025-04-01");
//   const [endDate, setEndDate] = useState("2026-03-31");

//   const cardStyle = {
//     p: 3,
//     borderRadius: 2,
//     backgroundColor: "#fff",
//     boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
//     mb: 4
//   };

//   const handlePrint = () => {
//     console.log("PRINT TDS & PARTY", { startDate, endDate });
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundColor: "#f4f6fa",
//         pt: 6,
//         pb: 6
//       }}
//     >
//       <Box sx={{ width: 900, mx: "auto" }}>

//         {/* ================= PERIOD TITLE ================= */}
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

//           {/* Start Date */}
//           <Box
//             display="grid"
//             gridTemplateColumns="160px 1fr 44px"
//             alignItems="center"
//             columnGap={2}
//             mb={2}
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
//                 border: "1px solid #bdbdbd",
//                 borderRadius: 1,
//                 textAlign: "center",
//                 fontWeight: 700,
//                 lineHeight: "34px",
//                 color: "#1976d2"
//               }}
//             >
//               ?
//             </Box>
//           </Box>

//           {/* End Date */}
//           <Box
//             display="grid"
//             gridTemplateColumns="160px 1fr"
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
//           </Box>

//         </Paper>

//         {/* ================= BUTTONS ================= */}
//         <Box
//           display="flex"
//           justifyContent="center"
//           gap={4}
//           mt={5}
//         >
//           <Button
//             variant="contained"
//             size="large"
//             onClick={handlePrint}
//             sx={{
//               px: 6,
//               fontWeight: 600,
//               backgroundColor: "#1976d2",
//               boxShadow: "0 4px 10px rgba(25,118,210,0.35)"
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
//               boxShadow: "0 4px 10px rgba(211,47,47,0.35)"
//             }}
//           >
//             CLOSE
//           </Button>
//         </Box>

//       </Box>
//     </Box>
//   );
// }

// export default TdsAndParty;








































































































import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

export default function TdsAndParty() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("2025-04-01");
  const [endDate, setEndDate] = useState("2026-03-31");

  const handlePrint = () => {
    navigate("/tds-party-print", {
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

        {/* TITLE */}

        <Typography
          variant="h5"
          fontWeight={600}
          textAlign="center"
          mb={2}
        >
          TDS & Party Report
        </Typography>

        {/* PERIOD CARD */}

        <Paper
          sx={{
            p: 2.5,
            borderRadius: 2.5,
            mb: 3
          }}
        >
          <Typography fontWeight={600} fontSize={15} mb={2}>
            Period
          </Typography>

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

        {/* BUTTONS */}

        <Box display="flex" justifyContent="center" gap={2.5}>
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
              px: 3.5,
              py: 1,
              fontSize: 14,
              fontWeight: 600,
              borderRadius: 2,
              minWidth: 120
            }}
          >
            Close
          </Button>
        </Box>

      </Box>
    </Box>
  );
}
