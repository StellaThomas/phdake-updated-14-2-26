// import { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Grid,
//   List,
//   ListItemButton,
//   ListItemText,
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

// export default function CanvassorPartyListing({
//   canvassorsData = [],   // ← pass from parent / API
//   groupHeadsData = []    // ← pass from parent / API
// }) {
//   const navigate = useNavigate();

//   const [selectedCanvassor, setSelectedCanvassor] = useState(null);
//   const [groupHead, setGroupHead] = useState("");
//   const [onlyNameMobile, setOnlyNameMobile] = useState(false);

//   /* ================= PRINT (NO PAGE NAVIGATION) ================= */

//   const handlePrint = () => {
//     window.print();
//   };

//   /* ================= UI ================= */

//   return (
//     <Box sx={{ p: 4, background: "#f4f6f8", minHeight: "100vh" }}>

//       {/* PAGE TITLE */}

//       <Typography variant="h4" fontWeight={700} mb={3}>
//         Canvassor Party Listing
//       </Typography>

//       {/* MAIN CARD */}

//       <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>

//         <Grid container spacing={4}>

//           {/* ================= LEFT — CANVASSOR LIST ================= */}

//           <Grid item xs={12} md={6}>
//             <Typography fontWeight={700} mb={2} fontSize={18}>
//               Canvassor Name
//             </Typography>

//             <Paper
//               variant="outlined"
//               sx={{
//                 height: 420,
//                 overflow: "auto",
//                 borderRadius: 2,
//                 bgcolor: "#fafafa",
//                 boxShadow: 1,
//                 p: 1.5
//               }}
//             >
//               <List dense>
//                 {canvassorsData.map((c) => (
//                   <ListItemButton
//                     key={c.id}
//                     selected={selectedCanvassor?.id === c.id}
//                     onClick={() => setSelectedCanvassor(c)}
//                     sx={{
//                       borderRadius: 1,
//                       mb: 0.5,
//                       "&.Mui-selected": {
//                         background: "#e3f2fd"
//                       }
//                     }}
//                   >
//                     <ListItemText
//                       primary={c.name}
//                       secondary={c.city}
//                       primaryTypographyProps={{ fontWeight: 600 }}
//                     />
//                   </ListItemButton>
//                 ))}
//               </List>
//             </Paper>
//           </Grid>

//           {/* ================= RIGHT SIDE ================= */}

//           <Grid item xs={12} md={6}>

//             {/* GROUP HEAD CARD */}

//             <Paper
//               elevation={2}
//               sx={{ p: 3, borderRadius: 3, mb: 3 }}
//             >
//               <Typography fontWeight={700} mb={2}>
//                 Group Head
//               </Typography>

//               <TextField
//                 select
//                 fullWidth
//                 value={groupHead}
//                 onChange={(e) => setGroupHead(e.target.value)}
//               >
//                 {groupHeadsData.map((g) => (
//                   <MenuItem key={g.id} value={g.name}>
//                     {g.name}
//                   </MenuItem>
//                 ))}
//               </TextField>
//             </Paper>

//             {/* CHECKBOX CARD */}

//             <Paper
//               elevation={2}
//               sx={{ p: 3, borderRadius: 3 }}
//             >
//               <Typography fontWeight={700} mb={1}>
//                 Options
//               </Typography>

//               <Divider sx={{ mb: 2 }} />

//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     checked={onlyNameMobile}
//                     onChange={(e) => setOnlyNameMobile(e.target.checked)}
//                   />
//                 }
//                 label="Print Only Name & Mobile No.?"
//               />
//             </Paper>

//           </Grid>
//         </Grid>

//         {/* ================= BUTTONS CENTER ================= */}

//         <Stack
//           direction="row"
//           spacing={4}
//           justifyContent="center"
//           mt={6}
//           sx={{ "@media print": { display: "none" } }}
//         >
//           <Button
//             variant="contained"
//             size="large"
//             startIcon={<PrintIcon />}
//             onClick={handlePrint}
//             sx={{
//               px: 6,
//               py: 1.5,
//               borderRadius: 2,
//               fontWeight: 700,
//               boxShadow: 3
//             }}
//           >
//             Print
//           </Button>

//           <Button
//             variant="contained"
//             color="error"
//             size="large"
//             startIcon={<CloseIcon />}
//             onClick={() => navigate(-1)}
//             sx={{
//               px: 6,
//               py: 1.5,
//               borderRadius: 2,
//               fontWeight: 700,
//               boxShadow: 3
//             }}
//           >
//             Close
//           </Button>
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
  List,
  ListItemButton,
  ListItemText,
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Button,
  Stack,
  Divider
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function CanvassorPartyListing({
  canvassorsData = [],
  groupHeadsData = []
}) {
  const navigate = useNavigate();

  const [selectedCanvassor, setSelectedCanvassor] = useState(null);
  const [groupHead, setGroupHead] = useState("");
  const [onlyNameMobile, setOnlyNameMobile] = useState(false);

  const handlePrint = () => window.print();

  return (
    <Box sx={{ p: 3, background: "#f3f4f6", minHeight: "100vh" }}>

      <Typography variant="h5" fontWeight={700} mb={2}>
        Canvassor Party Listing
      </Typography>

      <Paper elevation={4} sx={{ p: 3, borderRadius: 2 }}>

        <Grid container spacing={3}>

          {/* ===== LEFT — WHITE SQUARE BOX ===== */}
          <Grid item xs={12} md={4}>
            <Typography fontWeight={700} mb={1}>
              Canvassor Name
            </Typography>

            <Box
              sx={{
                width: 320,
                height: 320,                 // ✅ square
                background: "#ffffff",       // ✅ WHITE background
                border: "1px solid #bfc7d4",
                borderRadius: "18px",        // ✅ rounded like screenshot
                overflow: "auto"
              }}
            >
              <List dense>
                {canvassorsData.map((c) => (
                  <ListItemButton
                    key={c.id}
                    selected={selectedCanvassor?.id === c.id}
                    onClick={() => setSelectedCanvassor(c)}
                    sx={{ borderRadius: 1 }}
                  >
                    <ListItemText
                      primary={c.name}
                      secondary={c.city}
                    />
                  </ListItemButton>
                ))}
              </List>
            </Box>
          </Grid>

          {/* ===== RIGHT SIDE ===== */}
          <Grid item xs={12} md={8}>

            <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }}>
              <Typography fontWeight={700} mb={1}>
                Group Head
              </Typography>

              <TextField
                select
                size="small"
                fullWidth
                value={groupHead}
                onChange={(e) => setGroupHead(e.target.value)}
              >
                <MenuItem value="">Select</MenuItem>
                {groupHeadsData.map((g) => (
                  <MenuItem key={g.id} value={g.name}>
                    {g.name}
                  </MenuItem>
                ))}
              </TextField>
            </Paper>

            <Paper sx={{ p: 2, borderRadius: 2 }}>
              <Typography fontWeight={700}>
                Options
              </Typography>

              <Divider sx={{ my: 1 }} />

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
                label="Print Only Name & Mobile No."
              />
            </Paper>

          </Grid>
        </Grid>

        {/* ===== BUTTONS ===== */}
        <Stack
          direction="row"
          spacing={4}
          justifyContent="center"
          mt={4}
          sx={{ "@media print": { display: "none" } }}
        >
          <Button
            variant="contained"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            sx={{ px: 6, fontWeight: 700 }}
          >
            PRINT
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon />}
            onClick={() => navigate(-1)}
            sx={{ px: 6, fontWeight: 700 }}
          >
            CLOSE
          </Button>
        </Stack>

      </Paper>
    </Box>
  );
}
