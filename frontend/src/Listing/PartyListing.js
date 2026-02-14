// import { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Grid,
//   TextField,
//   MenuItem,
//   Checkbox,
//   FormControlLabel,
//   Button,
//   Stack,
//   Divider
// } from "@mui/material";

// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";
// import { useNavigate } from "react-router-dom";

// export default function PartyListing({
//   groupHeadsData = [],
//   citiesData = [],
//   partiesData = []
// }) {
//   const navigate = useNavigate();

//   const [groupHead, setGroupHead] = useState("");
//   const [city, setCity] = useState("");
//   const [mailingFormat, setMailingFormat] = useState(true);
//   const [onlyNameMobile, setOnlyNameMobile] = useState(false);

//   const handlePrint = () => {
//     navigate("/party-listing-print", {
//       state: {
//         groupHead,
//         city,
//         mailingFormat,
//         onlyNameMobile,
//         parties: partiesData
//       }
//     });
//   };

//   return (
//     <Box sx={{ p: 4, background: "#f4f6f8", minHeight: "100vh" }}>
//       <Typography variant="h4" fontWeight={700} mb={3}>
//         Party Listing
//       </Typography>

//       <Paper elevation={6} sx={{ p: 5, borderRadius: 3, maxWidth: 700 }}>
//         <Stack spacing={4}>

//           {/* GROUP HEAD */}
//           <Box>
//             <Typography fontWeight={700} mb={1}>
//               Group Head
//             </Typography>
//             <TextField
//               select
//               fullWidth
//               value={groupHead}
//               onChange={(e) => setGroupHead(e.target.value)}
//             >
//               {groupHeadsData.map(g => (
//                 <MenuItem key={g.id} value={g.name}>
//                   {g.name}
//                 </MenuItem>
//               ))}
//             </TextField>
//           </Box>

//           {/* CITY */}
//           <Box>
//             <Typography fontWeight={700} mb={1}>
//               City / District
//             </Typography>
//             <TextField
//               select
//               fullWidth
//               value={city}
//               onChange={(e) => setCity(e.target.value)}
//             >
//               {citiesData.map(c => (
//                 <MenuItem key={c.id} value={c.name}>
//                   {c.name}
//                 </MenuItem>
//               ))}
//             </TextField>
//           </Box>

//           <Divider />

//           {/* OPTIONS CARDS */}
//           <Grid container spacing={3}>
//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={mailingFormat}
//                       onChange={(e) => setMailingFormat(e.target.checked)}
//                     />
//                   }
//                   label="Mailing Listing Format"
//                 />
//               </Paper>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={onlyNameMobile}
//                       onChange={(e) => setOnlyNameMobile(e.target.checked)}
//                     />
//                   }
//                   label="Print Only Name & Mobile"
//                 />
//               </Paper>
//             </Grid>
//           </Grid>

//           {/* BUTTONS */}
//           <Stack direction="row" spacing={4} justifyContent="center" pt={2}>
//             <Button
//               variant="contained"
//               size="large"
//               startIcon={<PrintIcon />}
//               onClick={handlePrint}
//               sx={{ px: 6 }}
//             >
//               Print
//             </Button>

//             <Button
//               variant="contained"
//               color="error"
//               size="large"
//               startIcon={<CloseIcon />}
//               onClick={() => navigate(-1)}
//               sx={{ px: 6 }}
//             >
//               Close
//             </Button>
//           </Stack>

//         </Stack>
//       </Paper>
//     </Box>
//   );
// }



























import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Button,
  Stack
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function PartyListing({
  groupHeadsData = [],
  citiesData = [],
  partiesData = []
}) {
  const navigate = useNavigate();

  const [groupHead, setGroupHead] = useState("");
  const [city, setCity] = useState("");
  const [mailingFormat, setMailingFormat] = useState(true);
  const [onlyNameMobile, setOnlyNameMobile] = useState(false);

  const handlePrint = () => {
    navigate("/party-listing-print", {
      state: {
        groupHead,
        city,
        mailingFormat,
        onlyNameMobile,
        parties: partiesData
      }
    });
  };

  const card = {
    p: 2,
    borderRadius: 2,
    boxShadow: "0 3px 10px rgba(0,0,0,0.06)"
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#eef2f6", pt: 3 }}>
      <Box width={520} mx="auto">

        {/* TITLE */}
        <Typography variant="h5" fontWeight={600} mb={2}>
          Party Listing
        </Typography>

        <Paper sx={{ ...card }}>

          {/* SELECTS */}
          <Stack spacing={2}>

            <TextField
              select
              size="small"
              label="Group Head"
              value={groupHead}
              onChange={(e) => setGroupHead(e.target.value)}
              fullWidth
            >
              <MenuItem value="">Select</MenuItem>
              {groupHeadsData.map(g => (
                <MenuItem key={g.id} value={g.name}>
                  {g.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              size="small"
              label="City / District"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              fullWidth
            >
              <MenuItem value="">Select</MenuItem>
              {citiesData.map(c => (
                <MenuItem key={c.id} value={c.name}>
                  {c.name}
                </MenuItem>
              ))}
            </TextField>

          </Stack>

          {/* OPTIONS — SMALL CARDS */}
          <Grid container spacing={2} mt={1}>
            <Grid item xs={6}>
              <Paper variant="outlined" sx={{ p: 1, borderRadius: 2 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      checked={mailingFormat}
                      onChange={(e) =>
                        setMailingFormat(e.target.checked)
                      }
                    />
                  }
                  label="Mailing Format"
                />
              </Paper>
            </Grid>

            <Grid item xs={6}>
              <Paper variant="outlined" sx={{ p: 1, borderRadius: 2 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      checked={onlyNameMobile}
                      onChange={(e) =>
                        setOnlyNameMobile(e.target.checked)
                      }
                    />
                  }
                  label="Only Name & Mobile"
                />
              </Paper>
            </Grid>
          </Grid>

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
              onClick={handlePrint}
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

        </Paper>
      </Box>
    </Box>
  );
}
