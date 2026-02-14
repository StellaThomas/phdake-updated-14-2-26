// import React, { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Button,
//   Stack
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";

// export default function MisFbtStatement() {
//   const navigate = useNavigate();

//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);

//   const handlePrint = () => {
//     navigate("/mis-fbt-statement-print", {
//       state: { startDate, endDate }
//     });
//   };

//   return (
//     <LocalizationProvider dateAdapter={AdapterDayjs}>
//       <Box
//         sx={{
//           minHeight: "100vh",
//           background: "linear-gradient(180deg,#eef2f7,#e3e8ef)",
//           pt: 8
//         }}
//       >
//         {/* ===== WIDTH ===== */}
//         <Box maxWidth={900} mx="auto">

//           {/* ===== TITLE ===== */}
//           <Typography
//             variant="h3"
//             fontWeight={600}
//             textAlign="center"
//             mb={6}
//           >
//             Period
//           </Typography>

//           {/* ===== CARD ===== */}
//           <Paper
//             elevation={8}
//             sx={{
//               p: 5,
//               borderRadius: 4
//             }}
//           >
//             <Stack spacing={4}>

//               {/* START DATE */}
//               <Box
//                 display="grid"
//                 gridTemplateColumns="180px 1fr"
//                 alignItems="center"
//                 gap={3}
//               >
//                 <Typography fontWeight={600} fontSize={18}>
//                   Start Date :
//                 </Typography>

//                 <DatePicker
//                   value={startDate}
//                   onChange={setStartDate}
//                   slotProps={{
//                     textField: {
//                       fullWidth: true,
//                       size: "medium"
//                     }
//                   }}
//                 />
//               </Box>

//               {/* END DATE */}
//               <Box
//                 display="grid"
//                 gridTemplateColumns="180px 1fr"
//                 alignItems="center"
//                 gap={3}
//               >
//                 <Typography fontWeight={600} fontSize={18}>
//                   End Date :
//                 </Typography>

//                 <DatePicker
//                   value={endDate}
//                   onChange={setEndDate}
//                   slotProps={{
//                     textField: {
//                       fullWidth: true,
//                       size: "medium"
//                     }
//                   }}
//                 />
//               </Box>

//             </Stack>
//           </Paper>

//           {/* ===== BUTTONS ===== */}
//           <Stack
//             direction="row"
//             spacing={5}
//             justifyContent="center"
//             mt={7}
//           >
//             <Button
//               variant="contained"
//               size="large"
//               startIcon={<PrintIcon />}
//               onClick={handlePrint}
//               sx={{
//                 px: 6,
//                 py: 1.8,
//                 fontWeight: 600,
//                 borderRadius: 3,
//                 boxShadow: 4
//               }}
//             >
//               PRINT REPORT
//             </Button>

//             <Button
//               variant="contained"
//               color="error"
//               size="large"
//               startIcon={<CloseIcon />}
//               onClick={() => navigate(-1)}
//               sx={{
//                 px: 6,
//                 py: 1.8,
//                 fontWeight: 600,
//                 borderRadius: 3,
//                 boxShadow: 4
//               }}
//             >
//               CLOSE
//             </Button>
//           </Stack>

//         </Box>
//       </Box>
//     </LocalizationProvider>
//   );
// }



























































import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

export default function MisFbtStatement() {
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // const handlePrint = () => {
  //   navigate("/mis-fbt-statement-print", {
  //     state: { startDate, endDate }
  //   });
  // };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#eef2f6",
          pt: 4
        }}
      >
        <Box width={520} mx="auto">

          {/* TITLE */}
          <Typography
            variant="h5"
            fontWeight={600}
            textAlign="center"
            mb={2}
          >
            Period
          </Typography>

          {/* CARD */}
          <Paper
            sx={{
              p: 2.5,
              borderRadius: 3,
              boxShadow: 3
            }}
          >
            <Stack spacing={2}>

              {/* START DATE */}
              <Box
                display="grid"
                gridTemplateColumns="120px 1fr"
                alignItems="center"
                gap={2}
              >
                <Typography fontWeight={600}>
                  Start Date :
                </Typography>

                <DatePicker
                  value={startDate}
                  onChange={setStartDate}
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true
                    }
                  }}
                />
              </Box>

              {/* END DATE */}
              <Box
                display="grid"
                gridTemplateColumns="120px 1fr"
                alignItems="center"
                gap={2}
              >
                <Typography fontWeight={600}>
                  End Date :
                </Typography>

                <DatePicker
                  value={endDate}
                  onChange={setEndDate}
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true
                    }
                  }}
                />
              </Box>

            </Stack>
          </Paper>

          {/* BUTTONS */}
          <Stack
            direction="row"
            spacing={2}
            justifyContent="center"
            mt={3}
          >
            <Button
              variant="contained"
              size="medium"
              startIcon={<PrintIcon />}
              // onClick={handlePrint}
              sx={{ px: 4, fontWeight: 600 }}
            >
              Print
            </Button>

            <Button
              variant="contained"
              color="error"
              size="medium"
              startIcon={<CloseIcon />}
              onClick={() => navigate(-1)}
              sx={{ px: 4, fontWeight: 600 }}
            >
              Close
            </Button>
          </Stack>

        </Box>
      </Box>
    </LocalizationProvider>
  );
}
