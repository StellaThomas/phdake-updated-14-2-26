


// import { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Grid,
//   Button,
//   List,
//   ListItemButton,
//   ListItemText,
//   Divider,
//   Chip
// } from "@mui/material";

// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";
// import { useNavigate } from "react-router-dom";

// const reportTypes = [
//   "MIS Reports",
//   "Sales Publicationwise Summary",
//   "Sales Bookwise Partywise",
//   "Partywise Sales & Receipt",
//   "Books Details"
// ];

// export default function MISReportPanel() {
//   const navigate = useNavigate();
//   const [selected, setSelected] = useState(reportTypes[0]);

//   return (
//     <Box sx={{ p: 3 }}>

//       <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
//         <Typography variant="h5" fontWeight={800}>
//           MIS Report Console
//         </Typography>
//       </Paper>

//       <Grid container spacing={3}>

//         {/* LEFT REPORT LIST */}

//         <Grid item xs={12} md={3}>
//           <Paper sx={{ borderRadius: 3 }}>
//             <Box p={2}>
//               <Typography fontWeight={700} mb={1}>
//                 Type of Report
//               </Typography>

//               <List dense>
//                 {reportTypes.map((r) => (
//                   <ListItemButton
//                     key={r}
//                     selected={selected === r}
//                     onClick={() => setSelected(r)}
//                     sx={{ borderRadius: 2, mb: 0.5 }}
//                   >
//                     <ListItemText primary={r} />
//                   </ListItemButton>
//                 ))}
//               </List>
//             </Box>
//           </Paper>
//         </Grid>

//         {/* RIGHT WORK AREA */}

//         <Grid item xs={12} md={9}>
//           <Paper
//             sx={{
//               borderRadius: 3,
//               p: 3,
//               minHeight: 520,
//               display: "flex",
//               flexDirection: "column"
//             }}
//           >

//             <Typography variant="h6" fontWeight={700}>
//               Selected Report
//             </Typography>

//             <Chip label={selected} sx={{ mt: 1, mb: 3 }} />

//             <Divider />

//             <Box
//               sx={{
//                 flexGrow: 1,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center"
//               }}
//             >
//               <Typography color="text.secondary" fontWeight={600}>
//                 About to load report ...
//               </Typography>
//             </Box>

//             {/* ✅ SCREENSHOT STYLE BUTTONS */}

//             <Box
//               display="flex"
//               justifyContent="center"
//               gap={4}
//               mt={3}
//             >
//               <Button
//                 variant="contained"
//                 startIcon={<PrintIcon />}
//                 sx={{
//                   px: 6,
//                   py: 1.8,
//                   fontSize: 16,
//                   fontWeight: 700,
//                   letterSpacing: 1,
//                   borderRadius: 2,
//                   textTransform: "uppercase",
//                   boxShadow: 3
//                 }}
//               >
//                 Print Report
//               </Button>

//               <Button
//                 variant="contained"
//                 color="error"
//                 startIcon={<CloseIcon />}
//                 onClick={() => navigate(-1)}
//                 sx={{
//                   px: 6,
//                   py: 1.8,
//                   fontSize: 16,
//                   fontWeight: 700,
//                   letterSpacing: 1,
//                   borderRadius: 2,
//                   textTransform: "uppercase",
//                   boxShadow: 3
//                 }}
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
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Chip
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

const reportTypes = [
  "MIS Reports",
  "Sales Publicationwise Summary",
  "Sales Bookwise Partywise",
  "Partywise Sales & Receipt",
  "Books Details"
];

export default function MISReportPanel() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(reportTypes[0]);

  return (
    <Box sx={{ p: 2, background: "#f4f6f8", minHeight: "100vh" }}>

      {/* HEADER — smaller */}
      <Paper sx={{ p: 2, mb: 2, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={600}>
          MIS Report Console
        </Typography>
      </Paper>

      <Grid container spacing={2}>

        {/* LEFT REPORT LIST */}
        <Grid item xs={12} md={3}>
          <Paper sx={{ borderRadius: 3, p: 1.5 }}>
            <Typography fontWeight={600} mb={1} fontSize={14}>
              Type of Report
            </Typography>

            <List dense>
              {reportTypes.map((r) => (
                <ListItemButton
                  key={r}
                  dense
                  selected={selected === r}
                  onClick={() => setSelected(r)}
                  sx={{ borderRadius: 2, mb: 0.5 }}
                >
                  <ListItemText
                    primary={r}
                    primaryTypographyProps={{ fontSize: 13 }}
                  />
                </ListItemButton>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* RIGHT WORK AREA */}
        <Grid item xs={12} md={9}>
          <Paper
            sx={{
              borderRadius: 3,
              p: 2.5,
              minHeight: 380,
              display: "flex",
              flexDirection: "column"
            }}
          >
            <Typography fontWeight={600} fontSize={16}>
              Selected Report
            </Typography>

            <Chip
              label={selected}
              size="small"
              sx={{ mt: 1, mb: 2 }}
            />

            <Divider />

            <Box
              sx={{
                flexGrow: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Typography
                color="text.secondary"
                fontSize={14}
                fontWeight={600}
              >
                About to load report ...
              </Typography>
            </Box>

            {/* SHORT BUTTONS */}
            <Box
              display="flex"
              justifyContent="center"
              gap={3}
              mt={2}
            >
              <Button
                variant="contained"
                size="small"
                startIcon={<PrintIcon />}
                sx={{
                  px: 4,
                  py: 1,
                  fontWeight: 600,
                  borderRadius: 2,
                  textTransform: "uppercase"
                }}
              >
                Print
              </Button>

              <Button
                variant="contained"
                color="error"
                size="small"
                startIcon={<CloseIcon />}
                onClick={() => navigate(-1)}
                sx={{
                  px: 4,
                  py: 1,
                  fontWeight: 600,
                  borderRadius: 2,
                  textTransform: "uppercase"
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
