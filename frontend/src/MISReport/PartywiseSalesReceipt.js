// // import { useState } from "react";
// // import {
// //   Box,
// //   Paper,
// //   Typography,
// //   Grid,
// //   Button,
// //   Stack,
// //   Card,
// //   CardContent,
// //   TextField,
// //   Checkbox,
// //   List,
// //   ListItemButton,
// //   ListItemIcon,
// //   ListItemText,
// //   Divider
// // } from "@mui/material";

// // import EventIcon from "@mui/icons-material/Event";
// // import BusinessIcon from "@mui/icons-material/Business";
// // import PrintIcon from "@mui/icons-material/Print";
// // import CloseIcon from "@mui/icons-material/Close";

// // import { useNavigate } from "react-router-dom";

// // export default function PartywiseSalesReceipt() {
// //   const navigate = useNavigate();

// //   /* active panel switch */
// //   const [panel, setPanel] = useState("period");

// //   /* selected cities (structure only — backend later) */
// //   const [selectedCities, setSelectedCities] = useState([]);

// //   const toggleCity = (name) => {
// //     setSelectedCities(prev =>
// //       prev.includes(name)
// //         ? prev.filter(x => x !== name)
// //         : [...prev, name]
// //     );
// //   };

// //   /* ================= PANEL RENDER ================= */

// //   const renderPanel = () => {
// //     if (panel === "period") {
// //       return (
// //         <Card sx={{ borderRadius: 3 }}>
// //           <CardContent>
// //             <Typography fontWeight={800} mb={2}>
// //               Select Period
// //             </Typography>

// //             <Grid container spacing={2}>
// //               <Grid item xs={6}>
// //                 <TextField
// //                   label="Start Date"
// //                   type="date"
// //                   fullWidth
// //                   InputLabelProps={{ shrink: true }}
// //                 />
// //               </Grid>

// //               <Grid item xs={6}>
// //                 <TextField
// //                   label="End Date"
// //                   type="date"
// //                   fullWidth
// //                   InputLabelProps={{ shrink: true }}
// //                 />
// //               </Grid>
// //             </Grid>
// //           </CardContent>
// //         </Card>
// //       );
// //     }

// //     if (panel === "city") {
// //       return (
// //         <Card sx={{ borderRadius: 3 }}>
// //           <CardContent>
// //             <Typography fontWeight={800} mb={2}>
// //               City / District
// //             </Typography>

// //             <Paper
// //               variant="outlined"
// //               sx={{ maxHeight: 260, overflow: "auto" }}
// //             >
// //               <List dense>
// //                 <ListItemText
// //                   sx={{ p: 2 }}
// //                   primary="City/District list will load here from backend"
// //                 />

// //                 {/* structure only — no hardcoded real data */}
// //                 {["Sample City A", "Sample City B"].map((c) => (
// //                   <ListItemButton key={c} onClick={() => toggleCity(c)}>
// //                     <ListItemIcon>
// //                       <Checkbox checked={selectedCities.includes(c)} />
// //                     </ListItemIcon>
// //                     <ListItemText primary={c} />
// //                   </ListItemButton>
// //                 ))}
// //               </List>
// //             </Paper>

// //             <Button sx={{ mt: 2 }} variant="outlined">
// //               Select All
// //             </Button>
// //           </CardContent>
// //         </Card>
// //       );
// //     }
// //   };

// //   /* ================= UI ================= */

// //   return (
// //     <Box sx={{ p: 3, background: "#f4f6f8", minHeight: "100vh" }}>

// //       {/* HEADER */}

// //       <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
// //         <Typography variant="h5" fontWeight={800}>
// //           Partywise Sales & Receipt Statement
// //         </Typography>
// //         <Typography color="text.secondary">
// //           Configure filters and generate report
// //         </Typography>
// //       </Paper>

// //       <Grid container spacing={3}>

// //         {/* LEFT BUTTONS */}

// //         <Grid item xs={12} md={3}>
// //           <Stack spacing={2}>

// //             <Button
// //               variant={panel === "period" ? "contained" : "outlined"}
// //               startIcon={<EventIcon />}
// //               onClick={() => setPanel("period")}
// //               sx={{ justifyContent: "flex-start", py: 1.6, borderRadius: 3 }}
// //             >
// //               Period
// //             </Button>

// //             <Button
// //               variant={panel === "city" ? "contained" : "outlined"}
// //               startIcon={<BusinessIcon />}
// //               onClick={() => setPanel("city")}
// //               sx={{ justifyContent: "flex-start", py: 1.6, borderRadius: 3 }}
// //             >
// //               City / District
// //             </Button>

// //           </Stack>
// //         </Grid>

// //         {/* RIGHT WORK PANEL */}

// //         <Grid item xs={12} md={9}>
// //           <Paper sx={{ borderRadius: 3, p: 3 }}>

// //             {renderPanel()}

// //             <Divider sx={{ my: 3 }} />

// //             <Typography color="text.secondary" fontWeight={600}>
// //               About to load report…
// //             </Typography>

// //             {/* ACTION BUTTONS */}

// //             <Box display="flex" justifyContent="center" gap={4} mt={3}>

// //               <Button
// //                 variant="contained"
// //                 startIcon={<PrintIcon />}
// //                 sx={{ px: 6, py: 1.4, fontWeight: 700 }}
// //                 onClick={() =>
// //                   navigate("/partywise-sales-receipt-print")
// //                 }
// //               >
// //                 Print
// //               </Button>

// //               <Button
// //                 variant="contained"
// //                 color="error"
// //                 startIcon={<CloseIcon />}
// //                 onClick={() => navigate(-1)}
// //                 sx={{ px: 6, py: 1.4, fontWeight: 700 }}
// //               >
// //                 Close
// //               </Button>

// //             </Box>

// //           </Paper>
// //         </Grid>

// //       </Grid>
// //     </Box>
// //   );
// // }





























// import { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Grid,
//   Button,
//   Stack,
//   TextField,
//   Checkbox,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider
// } from "@mui/material";

// import EventIcon from "@mui/icons-material/Event";
// import BusinessIcon from "@mui/icons-material/Business";
// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";

// import { useNavigate } from "react-router-dom";

// export default function PartywiseSalesReceipt() {
//   const navigate = useNavigate();

//   const [panel, setPanel] = useState("period");
//   const [selectedCities, setSelectedCities] = useState([]);

//   const toggleCity = (name) => {
//     setSelectedCities(prev =>
//       prev.includes(name)
//         ? prev.filter(x => x !== name)
//         : [...prev, name]
//     );
//   };

//   /* ===== PANEL CONTENT ===== */

//   const renderPanel = () => {
//     if (panel === "period") {
//       return (
//         <Box>
//           <Typography fontWeight={600} mb={1}>
//             Period
//           </Typography>

//           <Grid container spacing={2}>
//             <Grid item xs={6}>
//               <TextField
//                 size="small"
//                 type="date"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//               />
//             </Grid>

//             <Grid item xs={6}>
//               <TextField
//                 size="small"
//                 type="date"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//               />
//             </Grid>
//           </Grid>
//         </Box>
//       );
//     }

//     if (panel === "city") {
//       return (
//         <Box>
//           <Typography fontWeight={700} mb={1}>
//             City / District
//           </Typography>

//           <Paper
//             variant="outlined"
//             sx={{
//               maxHeight: 200,
//               overflow: "auto",
//               borderRadius: 2
//             }}
//           >
//             <List dense>
//               {["Sample City A", "Sample City B"].map((c) => (
//                 <ListItemButton
//                   key={c}
//                   dense
//                   onClick={() => toggleCity(c)}
//                 >
//                   <ListItemIcon>
//                     <Checkbox
//                       size="small"
//                       checked={selectedCities.includes(c)}
//                     />
//                   </ListItemIcon>
//                   <ListItemText primary={c} />
//                 </ListItemButton>
//               ))}
//             </List>
//           </Paper>
//         </Box>
//       );
//     }
//   };

//   /* ===== UI ===== */

//   return (
//     <Box sx={{ p: 2, background: "#f4f6f8", minHeight: "100vh" }}>

//       {/* HEADER — smaller */}
//       <Paper sx={{ p: 2, mb: 2, borderRadius: 3 }}>
//         <Typography variant="h6" fontWeight={600}>
//           Partywise Sales & Receipt
//         </Typography>
//       </Paper>

//       <Grid container spacing={2}>

//         {/* LEFT PANEL */}
//         <Grid item xs={12} md={3}>
//           <Stack spacing={1.5}>
//             <Button
//               size="small"
//               variant={panel === "period" ? "contained" : "outlined"}
//               startIcon={<EventIcon />}
//               onClick={() => setPanel("period")}
//               sx={{ justifyContent: "flex-start", borderRadius: 2 }}
//             >
//               Period
//             </Button>

//             <Button
//               size="small"
//               variant={panel === "city" ? "contained" : "outlined"}
//               startIcon={<BusinessIcon />}
//               onClick={() => setPanel("city")}
//               sx={{ justifyContent: "flex-start", borderRadius: 2 }}
//             >
//               City / District
//             </Button>
//           </Stack>
//         </Grid>

//         {/* RIGHT PANEL */}
//         <Grid item xs={12} md={9}>
//           <Paper sx={{ p: 2.5, borderRadius: 3 }}>

//             {renderPanel()}

//             <Divider sx={{ my: 2 }} />

//             <Typography
//               color="text.secondary"
//               fontSize={13}
//               fontWeight={600}
//             >
//               About to load report...
//             </Typography>

//             {/* ACTION BUTTONS */}
//             <Box
//               display="flex"
//               justifyContent="center"
//               gap={3}
//               mt={2}
//             >
//               <Button
//                 size="small"
//                 variant="contained"
//                 startIcon={<PrintIcon />}
//                 sx={{ px: 4, fontWeight: 600 }}
//                 onClick={() =>
//                   navigate("/partywise-sales-receipt-print")
//                 }
//               >
//                 Print
//               </Button>

//               <Button
//                 size="small"
//                 variant="contained"
//                 color="error"
//                 startIcon={<CloseIcon />}
//                 onClick={() => navigate(-1)}
//                 sx={{ px: 4, fontWeight: 600 }}
//               >
//                 Close
//               </Button>
//             </Box>

//           </Paper>
//         </Grid>

//       </Grid>
//     </Box>
//   );
// }






































import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  Stack,
  TextField,
  Checkbox,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import BusinessIcon from "@mui/icons-material/Business";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function PartywiseSalesReceipt() {
  const navigate = useNavigate();

  const [panel, setPanel] = useState("period");
  const [selectedCities, setSelectedCities] = useState([]);

  const toggleCity = (name) => {
    setSelectedCities(prev =>
      prev.includes(name)
        ? prev.filter(x => x !== name)
        : [...prev, name]
    );
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#eef2f7,#e6ebf2)",
        p: 4
      }}
    >
      {/* HEADER */}
      <Typography
        variant="h4"
        fontWeight={700}
        mb={4}
        sx={{ letterSpacing: 0.5 }}
      >
        Partywise Sales & Receipt
      </Typography>

      <Grid container spacing={4}>
        {/* LEFT MENU */}
        <Grid item xs={12} md={3}>
          <Paper
            elevation={4}
            sx={{
              p: 2,
              borderRadius: 3,
              background: "#ffffff"
            }}
          >
            <Stack spacing={2}>
              <Button
                variant={panel === "period" ? "contained" : "outlined"}
                startIcon={<EventIcon />}
                onClick={() => setPanel("period")}
                sx={{
                  justifyContent: "flex-start",
                  py: 1.4,
                  borderRadius: 2,
                  fontWeight: 600
                }}
              >
                Period
              </Button>

              <Button
                variant={panel === "city" ? "contained" : "outlined"}
                startIcon={<BusinessIcon />}
                onClick={() => setPanel("city")}
                sx={{
                  justifyContent: "flex-start",
                  py: 1.4,
                  borderRadius: 2,
                  fontWeight: 600
                }}
              >
                City / District
              </Button>
            </Stack>
          </Paper>
        </Grid>

        {/* RIGHT CONTENT */}
        <Grid item xs={12} md={9}>
          <Paper
            elevation={6}
            sx={{
              p: 4,
              borderRadius: 4,
              background: "#ffffff"
            }}
          >
            {/* PERIOD PANEL */}
            {panel === "period" && (
              <>
                <Typography fontWeight={700} mb={3} fontSize={18}>
                  Select Period
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <TextField
                      label="Start Date"
                      type="date"
                      fullWidth
                      size="medium"
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <TextField
                      label="End Date"
                      type="date"
                      fullWidth
                      size="medium"
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                </Grid>
              </>
            )}

            {/* CITY PANEL */}
            {panel === "city" && (
              <>
                <Typography fontWeight={700} mb={3} fontSize={18}>
                  Select City / District
                </Typography>

                <Paper
                  variant="outlined"
                  sx={{
                    maxHeight: 220,
                    overflow: "auto",
                    borderRadius: 3,
                    p: 1
                  }}
                >
                  <List>
                    {["Sample City A", "Sample City B"].map((c) => (
                      <ListItemButton
                        key={c}
                        onClick={() => toggleCity(c)}
                        sx={{ borderRadius: 2 }}
                      >
                        <ListItemIcon>
                          <Checkbox
                            checked={selectedCities.includes(c)}
                          />
                        </ListItemIcon>
                        <ListItemText primary={c} />
                      </ListItemButton>
                    ))}
                  </List>
                </Paper>
              </>
            )}

            <Divider sx={{ my: 4 }} />

            {/* ACTION BUTTONS */}
            <Box
              display="flex"
              justifyContent="center"
              gap={4}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<PrintIcon />}
                onClick={() =>
                  navigate("/partywise-sales-receipt-print")
                }
                sx={{
                  px: 6,
                  py: 1.5,
                  fontWeight: 700,
                  borderRadius: 2,
                  boxShadow: 3
                }}
              >
                Print
              </Button>

              <Button
                variant="contained"
                color="error"
                size="large"
                startIcon={<CloseIcon />}
                onClick={() => navigate(-1)}
                sx={{
                  px: 6,
                  py: 1.5,
                  fontWeight: 700,
                  borderRadius: 2,
                  boxShadow: 3
                }}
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
