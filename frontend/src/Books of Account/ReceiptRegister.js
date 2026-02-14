// import React, { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   IconButton
// } from "@mui/material";
// import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

// function ReceiptRegister() {
//   const [startDate, setStartDate] = useState("2026-04-01");
//   const [endDate, setEndDate] = useState("2026-03-31");

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundColor: "#f4f6fa",
//         pt: 6,
//         pb: 6,
//       }}
//     >
//       <Box sx={{ width: 900, mx: "auto" }}>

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
//         <Paper
//           elevation={3}
//           sx={{
//             p: 4,
//             borderRadius: 2,
//             backgroundColor: "#fff",
//             boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
//             mb: 6,
//           }}
//         >
//           {/* START DATE */}
//           <Box
//             display="grid"
//             gridTemplateColumns="160px 1fr 40px"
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
//               InputProps={{
//                 endAdornment: (
//                   <IconButton size="small">
//                     <CalendarMonthIcon fontSize="small" />
//                   </IconButton>
//                 ),
//               }}
//             />

//             <Box
//               sx={{
//                 width: 34,
//                 height: 34,
//                 border: "1px solid #999",
//                 borderRadius: 1,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 userSelect: "none",
//               }}
//             >
//               ?
//             </Box>
//           </Box>

//           {/* END DATE */}
//           <Box
//             display="grid"
//             gridTemplateColumns="160px 1fr 40px"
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
//               InputProps={{
//                 endAdornment: (
//                   <IconButton size="small">
//                     <CalendarMonthIcon fontSize="small" />
//                   </IconButton>
//                 ),
//               }}
//             />

//             <Box />
//           </Box>
//         </Paper>

//         {/* ================= FOOTER BUTTONS ================= */}
//         <Box
//           display="flex"
//           justifyContent="center"
//           gap={4}
//         >
//           <Button
//             variant="contained"
//             size="large"
//             sx={{
//               px: 6,
//               fontWeight: 600,
//               backgroundColor: "#1976d2",
//               boxShadow: "0 4px 10px rgba(25,118,210,0.35)",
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
//               boxShadow: "0 4px 10px rgba(211,47,47,0.35)",
//             }}
//           >
//             CLOSE
//           </Button>
//         </Box>

//       </Box>
//     </Box>
//   );
// }

// export default ReceiptRegister;
















































































































import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  Grid
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import { useNavigate } from "react-router-dom";

export default function ReceiptRegister() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("2026-04-01");
  const [endDate, setEndDate] = useState("2026-03-31");

  const handlePrint = () => {
    navigate("/receipt-register-print", {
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
          Receipt Register
        </Typography>

        {/* PERIOD CARD */}

        <Paper elevation={5} sx={{ p: 2.5, borderRadius: 2.5 }}>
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
                InputProps={{
                  endAdornment: (
                    <IconButton size="small">
                      <CalendarMonthIcon fontSize="small" />
                    </IconButton>
                  )
                }}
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
                InputProps={{
                  endAdornment: (
                    <IconButton size="small">
                      <CalendarMonthIcon fontSize="small" />
                    </IconButton>
                  )
                }}
              />
            </Grid>

          </Grid>
        </Paper>

        {/* BUTTONS */}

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
