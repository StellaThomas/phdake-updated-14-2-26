// import React, { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button
// } from "@mui/material";

// function PurchaseReturnDebitNoteRegister() {
//   const [startDate, setStartDate] = useState("2026-04-01");
//   const [endDate, setEndDate] = useState("2026-03-31");

//   return (
//     <Box sx={{ minHeight: "100vh", backgroundColor: "#f4f6fa", pt: 6, pb: 6 }}>
//       <Box sx={{ width: 900, mx: "auto" }}>

//         <Typography variant="h4" fontWeight={700} textAlign="center" mb={4}>
//           Period
//         </Typography>

//         <Paper
//           elevation={3}
//           sx={{
//             p: 4,
//             borderRadius: 2,
//             boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
//             mb: 6
//           }}
//         >
//           <Box display="grid" gridTemplateColumns="160px 1fr 44px" gap={2} mb={3}>
//             <Typography fontWeight={600}>Start Date :</Typography>
//             <TextField type="date" size="small" value={startDate} onChange={e => setStartDate(e.target.value)} />
//             <Box sx={{ border: "1px solid #999", textAlign: "center", fontWeight: 700 }}>?</Box>
//           </Box>

//           <Box display="grid" gridTemplateColumns="160px 1fr 44px" gap={2}>
//             <Typography fontWeight={600}>End Date :</Typography>
//             <TextField type="date" size="small" value={endDate} onChange={e => setEndDate(e.target.value)} />
//             <Box />
//           </Box>
//         </Paper>

//         <Box display="flex" justifyContent="center" gap={4}>
//           <Button variant="contained" size="large" sx={{ px: 6, fontWeight: 600, backgroundColor: "#1976d2" }}>
//             PRINT REPORT
//           </Button>
//           <Button variant="contained" size="large" color="error" sx={{ px: 6, fontWeight: 600 }}>
//             CLOSE
//           </Button>
//         </Box>

//       </Box>
//     </Box>
//   );
// }

// export default PurchaseReturnDebitNoteRegister;


























































































import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import { useNavigate } from "react-router-dom";

export default function PurchaseReturnDebitNoteRegister() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState("2026-04-01");
  const [endDate, setEndDate] = useState("2026-03-31");

  const handlePrint = () => {
    navigate("/purchase-return-debit-note-print", {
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
          Purchase Return Debit Note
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
