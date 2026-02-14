// import { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   Grid,
//   Button,
//   Stack,
//   Card,
//   CardContent,
//   TextField,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Divider,
//   Radio,
//   RadioGroup,
//   FormControlLabel
// } from "@mui/material";

// import EventIcon from "@mui/icons-material/Event";
// import TagIcon from "@mui/icons-material/Tag";
// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";

// import { useNavigate } from "react-router-dom";

// export default function BooksDetails() {
//   const navigate = useNavigate();

//   const [panel, setPanel] = useState("period");
//   const [showDetails, setShowDetails] = useState("yes");

//   /* backend data will come later */
//   const books = [];

//   /* ================= PANELS ================= */

//   const renderPanel = () => {
//     if (panel === "period") {
//       return (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent>
//             <Typography fontWeight={800} mb={2}>
//               Select Period
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={6}>
//                 <TextField
//                   label="Start Date"
//                   type="date"
//                   fullWidth
//                   InputLabelProps={{ shrink: true }}
//                 />
//               </Grid>

//               <Grid item xs={6}>
//                 <TextField
//                   label="End Date"
//                   type="date"
//                   fullWidth
//                   InputLabelProps={{ shrink: true }}
//                 />
//               </Grid>
//             </Grid>
//           </CardContent>
//         </Card>
//       );
//     }

//     if (panel === "book") {
//       return (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent>
//             <Typography fontWeight={800} mb={2}>
//               Book Code
//             </Typography>

//             <TextField
//               label="Enter Book Code"
//               fullWidth
//               sx={{ mb: 2 }}
//             />

//             <Paper variant="outlined" sx={{ maxHeight: 260 }}>
//               <Table size="small">
//                 <TableHead>
//                   <TableRow>
//                     <TableCell><b>Book Code</b></TableCell>
//                     <TableCell><b>Book Name</b></TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {books.length === 0 && (
//                     <TableRow>
//                       <TableCell colSpan={2}>
//                         Book data will load here from backend
//                       </TableCell>
//                     </TableRow>
//                   )}

//                   {books.map(b => (
//                     <TableRow key={b.id || b.code}>
//                       <TableCell>{b.code}</TableCell>
//                       <TableCell>{b.name}</TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </Paper>

//           </CardContent>
//         </Card>
//       );
//     }
//   };

//   /* ================= UI ================= */

//   return (
//     <Box sx={{ p: 3, background: "#f4f6f8", minHeight: "100vh" }}>

//       {/* HEADER */}

//       <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
//         <Typography variant="h5" fontWeight={800}>
//           Books Details
//         </Typography>
//         <Typography color="text.secondary">
//           Configure report filters
//         </Typography>
//       </Paper>

//       <Grid container spacing={3}>

//         {/* LEFT BUTTONS */}

//         <Grid item xs={12} md={3}>
//           <Stack spacing={2}>

//             <Button
//               variant={panel === "period" ? "contained" : "outlined"}
//               startIcon={<EventIcon />}
//               onClick={() => setPanel("period")}
//               sx={{ justifyContent: "flex-start", py: 1.6, borderRadius: 3 }}
//             >
//               Period
//             </Button>

//             <Button
//               variant={panel === "book" ? "contained" : "outlined"}
//               startIcon={<TagIcon />}
//               onClick={() => setPanel("book")}
//               sx={{ justifyContent: "flex-start", py: 1.6, borderRadius: 3 }}
//             >
//               Book Code
//             </Button>

//           </Stack>
//         </Grid>

//         {/* RIGHT PANEL */}

//         <Grid item xs={12} md={9}>
//           <Paper sx={{ borderRadius: 3, p: 3 }}>

//             {/* ✅ SHOW DETAILS CARD (ADDED) */}

//             <Card sx={{ borderRadius: 3, mb: 3 }}>
//               <CardContent>
//                 <Typography fontWeight={800} mb={1}>
//                   Show Details ?
//                 </Typography>

//                 <RadioGroup
//                   row
//                   value={showDetails}
//                   onChange={(e) => setShowDetails(e.target.value)}
//                 >
//                   <FormControlLabel
//                     value="yes"
//                     control={<Radio />}
//                     label="Yes"
//                   />
//                   <FormControlLabel
//                     value="no"
//                     control={<Radio />}
//                     label="No"
//                   />
//                 </RadioGroup>
//               </CardContent>
//             </Card>

//             {/* SWITCHED PANEL */}

//             {renderPanel()}

//             <Divider sx={{ my: 3 }} />

//             <Typography color="text.secondary" fontWeight={600}>
//               About to load report…
//             </Typography>

//             {/* ACTION BUTTONS */}

//             <Box display="flex" justifyContent="center" gap={4} mt={3}>

//               <Button
//                 variant="contained"
//                 startIcon={<PrintIcon />}
//                 sx={{ px: 6, py: 1.4, fontWeight: 700 }}
//                 onClick={() => navigate("/books-details-print")}
//               >
//                 Print
//               </Button>

//               <Button
//                 variant="contained"
//                 color="error"
//                 startIcon={<CloseIcon />}
//                 onClick={() => navigate(-1)}
//                 sx={{ px: 6, py: 1.4, fontWeight: 700 }}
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
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Divider,
  Radio,
  RadioGroup,
  FormControlLabel
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import TagIcon from "@mui/icons-material/Tag";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function BooksDetails() {
  const navigate = useNavigate();

  const [panel, setPanel] = useState("period");
  const [showDetails, setShowDetails] = useState("yes");

  const books = []; // backend data later

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f3f5f9",
        p: 3
      }}
    >
      {/* HEADER */}
      <Typography variant="h4" fontWeight={600} mb={3}>
        Books Details
      </Typography>

      <Grid container spacing={3}>
        {/* LEFT MENU */}
        <Grid item xs={12} md={3}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Stack spacing={1.5}>
              <Button
                size="small"
                variant={panel === "period" ? "contained" : "outlined"}
                startIcon={<EventIcon fontSize="small" />}
                onClick={() => setPanel("period")}
                sx={{ justifyContent: "flex-start" }}
              >
                Period
              </Button>

              <Button
                size="small"
                variant={panel === "book" ? "contained" : "outlined"}
                startIcon={<TagIcon fontSize="small" />}
                onClick={() => setPanel("book")}
                sx={{ justifyContent: "flex-start" }}
              >
                Book Code
              </Button>
            </Stack>
          </Paper>
        </Grid>

        {/* RIGHT CONTENT */}
        <Grid item xs={12} md={9}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>

            {/* SHOW DETAILS */}
            <Box mb={2}>
              <Typography fontWeight={600} mb={1}>
                Show Details
              </Typography>

              <RadioGroup
                row
                value={showDetails}
                onChange={(e) => setShowDetails(e.target.value)}
              >
                <FormControlLabel
                  value="yes"
                  control={<Radio size="small" />}
                  label="Yes"
                />
                <FormControlLabel
                  value="no"
                  control={<Radio size="small" />}
                  label="No"
                />
              </RadioGroup>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* PERIOD PANEL */}
            {panel === "period" && (
              <Grid container spacing={2} mb={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    size="small"
                    label="Start Date"
                    type="date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    size="small"
                    label="End Date"
                    type="date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
              </Grid>
            )}

            {/* BOOK PANEL */}
            {panel === "book" && (
              <Box mb={2}>
                <TextField
                  size="small"
                  label="Enter Book Code"
                  fullWidth
                  sx={{ mb: 2 }}
                />

                <Paper variant="outlined" sx={{ maxHeight: 220 }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell><b>Code</b></TableCell>
                        <TableCell><b>Name</b></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {books.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={2}>
                            Book data will load here
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </Paper>
              </Box>
            )}

            <Divider sx={{ my: 2 }} />

            {/* ACTION BUTTONS */}
            <Stack
              direction="row"
              spacing={2}
              justifyContent="center"
            >
              <Button
                size="small"
                variant="contained"
                startIcon={<PrintIcon fontSize="small" />}
                onClick={() => navigate("/books-details-print")}
                sx={{ px: 4 }}
              >
                Print
              </Button>

              <Button
                size="small"
                variant="contained"
                color="error"
                startIcon={<CloseIcon fontSize="small" />}
                onClick={() => navigate(-1)}
                sx={{ px: 4 }}
              >
                Close
              </Button>
            </Stack>

          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
