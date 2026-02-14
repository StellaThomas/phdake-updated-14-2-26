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
//   Radio,
//   RadioGroup,
//   FormControlLabel,
//   TextField,
//   List,
//   ListItemButton,
//   ListItemText,
//   Checkbox,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Divider
// } from "@mui/material";

// import MenuBookIcon from "@mui/icons-material/MenuBook";
// import EventIcon from "@mui/icons-material/Event";
// import TagIcon from "@mui/icons-material/Tag";
// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";

// import { useNavigate } from "react-router-dom";

// export default function SalesBookwisePartywise() {
//   const navigate = useNavigate();

//   const [publications, setPublications] = useState([]);
//   const [books, setBooks] = useState([]);
//   const [parties, setParties] = useState([]);

//   const [activePanel, setActivePanel] = useState("publication");
//   const [showBooks, setShowBooks] = useState("yes");
//   const [checkedPubs, setCheckedPubs] = useState([]);

//   const togglePub = (name) => {
//     setCheckedPubs((prev) =>
//       prev.includes(name)
//         ? prev.filter((x) => x !== name)
//         : [...prev, name]
//     );
//   };

//   const renderPanel = () => {
//     if (activePanel === "publication") {
//       return (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent>
//             <Typography fontWeight={700} mb={2}>
//               Publications
//             </Typography>

//             <Paper variant="outlined" sx={{ maxHeight: 240, overflow: "auto" }}>
//               <List dense>
//                 {publications.length === 0 && (
//                   <ListItemText sx={{ p: 2 }} primary="Publication data will load here from backend" />
//                 )}

//                 {publications.map((p) => (
//                   <ListItemButton key={p.id || p.name} onClick={() => togglePub(p.name)}>
//                     <Checkbox checked={checkedPubs.includes(p.name)} />
//                     <ListItemText primary={p.name} />
//                   </ListItemButton>
//                 ))}
//               </List>
//             </Paper>

//             <Button sx={{ mt: 2 }} variant="outlined">
//               Select All
//             </Button>
//           </CardContent>
//         </Card>
//       );
//     }

//     if (activePanel === "period") {
//       return (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent>
//             <Typography fontWeight={700} mb={2}>
//               Period
//             </Typography>

//             <Grid container spacing={2}>
//               <Grid item xs={6}>
//                 <TextField label="Start Date" type="date" fullWidth InputLabelProps={{ shrink: true }} />
//               </Grid>

//               <Grid item xs={6}>
//                 <TextField label="End Date" type="date" fullWidth InputLabelProps={{ shrink: true }} />
//               </Grid>
//             </Grid>
//           </CardContent>
//         </Card>
//       );
//     }

//     if (activePanel === "book") {
//       return (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent>
//             <Typography fontWeight={700} mb={2}>
//               Book Name / Code
//             </Typography>

//             <TextField label="Book Code" fullWidth sx={{ mb: 2 }} />

//             <Paper variant="outlined" sx={{ maxHeight: 220 }}>
//               <Table size="small">
//                 <TableHead>
//                   <TableRow>
//                     <TableCell>Book Code</TableCell>
//                     <TableCell>Book Name</TableCell>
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

//                   {books.map((b) => (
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

//   return (
//     <Box sx={{ p: 3 }}>

//       <Paper sx={{ p: 3, mb: 3, borderRadius: 3 }}>
//         <Typography variant="h5" fontWeight={800}>
//           Sales Bookwise Partywise
//         </Typography>
//         <Typography color="text.secondary">
//           Configure report filters
//         </Typography>
//       </Paper>

//       <Grid container spacing={3}>

//         <Grid item xs={12} md={3}>
//           <Stack spacing={2}>

//             <Button
//               variant={activePanel==="publication"?"contained":"outlined"}
//               startIcon={<MenuBookIcon />}
//               onClick={() => setActivePanel("publication")}
//               sx={{ justifyContent: "flex-start", py: 1.6, borderRadius: 3 }}
//             >
//               Publication
//             </Button>

//             <Button
//               variant={activePanel==="period"?"contained":"outlined"}
//               startIcon={<EventIcon />}
//               onClick={() => setActivePanel("period")}
//               sx={{ justifyContent: "flex-start", py: 1.6, borderRadius: 3 }}
//             >
//               Period
//             </Button>

//             <Button
//               variant={activePanel==="book"?"contained":"outlined"}
//               startIcon={<TagIcon />}
//               onClick={() => setActivePanel("book")}
//               sx={{ justifyContent: "flex-start", py: 1.6, borderRadius: 3 }}
//             >
//               Book Code
//             </Button>

//           </Stack>
//         </Grid>

//         <Grid item xs={12} md={9}>
//           <Paper sx={{ borderRadius: 3, p: 3 }}>

//             <Card sx={{ borderRadius: 3, mb: 3 }}>
//               <CardContent>
//                 <Typography fontWeight={700}>Show Books ?</Typography>
//                 <RadioGroup row value={showBooks} onChange={(e)=>setShowBooks(e.target.value)}>
//                   <FormControlLabel value="yes" control={<Radio />} label="Yes"/>
//                   <FormControlLabel value="no" control={<Radio />} label="No"/>
//                 </RadioGroup>
//               </CardContent>
//             </Card>

//             {renderPanel()}

//             <Card sx={{ borderRadius: 3, mt: 3 }}>
//               <CardContent>
//                 <Typography fontWeight={700} mb={2}>Party</Typography>

//                 <Paper variant="outlined" sx={{ maxHeight: 220, overflow: "auto" }}>
//                   <List dense>
//                     {parties.length === 0 && (
//                       <ListItemText sx={{ p: 2 }} primary="Party data will load here from backend" />
//                     )}
//                     {parties.map((p) => (
//                       <ListItemButton key={p.id || p.name}>
//                         <ListItemText primary={p.name} />
//                       </ListItemButton>
//                     ))}
//                   </List>
//                 </Paper>
//               </CardContent>
//             </Card>

//             <Divider sx={{ my: 3 }} />

//             {/* ✅ ONLY THIS BLOCK UPDATED */}

//             <Box display="flex" justifyContent="center" gap={4}>
//               <Button
//                 variant="contained"
//                 startIcon={<PrintIcon />}
//                 onClick={() => navigate("/sales-bookwise-partywise-print")}
//                 sx={{ px: 6 }}
//               >
//                 Print
//               </Button>

//               <Button
//                 variant="contained"
//                 color="error"
//                 startIcon={<CloseIcon />}
//                 onClick={()=>navigate(-1)}
//                 sx={{ px: 6 }}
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
  Card,
  CardContent,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  List,
  ListItemText,
  Divider
} from "@mui/material";

import MenuBookIcon from "@mui/icons-material/MenuBook";
import EventIcon from "@mui/icons-material/Event";
import TagIcon from "@mui/icons-material/Tag";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";

import { useNavigate } from "react-router-dom";

export default function SalesBookwisePartywise() {
  const navigate = useNavigate();

  const [activePanel, setActivePanel] = useState("publication");
  const [showBooks, setShowBooks] = useState("yes");

  /* ================= PANEL CONTENT ================= */

  const renderPanel = () => {
    if (activePanel === "publication") {
      return (
        <Card sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography fontWeight={700} fontSize={16} mb={2}>
              Publications
            </Typography>

            <Paper
              variant="outlined"
              sx={{
                height: 200,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Typography color="text.secondary">
                Publication data will load here
              </Typography>
            </Paper>
          </CardContent>
        </Card>
      );
    }

    if (activePanel === "period") {
      return (
        <Card sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography fontWeight={700} fontSize={16} mb={2}>
              Period
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  size="small"
                  label="Start Date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  size="small"
                  label="End Date"
                  type="date"
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      );
    }

    if (activePanel === "book") {
      return (
        <Card sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography fontWeight={700} fontSize={16} mb={2}>
              Book Code
            </Typography>

            <TextField
              size="small"
              label="Book Code"
              fullWidth
              sx={{ mb: 2 }}
            />

            <Paper
              variant="outlined"
              sx={{
                height: 180,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Typography color="text.secondary">
                Book data will load here
              </Typography>
            </Paper>
          </CardContent>
        </Card>
      );
    }
  };

  /* ================= UI ================= */

  return (
    <Box sx={{ p: 3, background: "#f4f6f8", minHeight: "100vh" }}>

      {/* HEADER */}
      <Typography variant="h5" fontWeight={700} mb={3}>
        Sales Bookwise Partywise
      </Typography>

      <Grid container spacing={3}>

        {/* LEFT SIDE MENU */}
        <Grid item xs={12} md={3}>
          <Stack spacing={2}>
            <Button
              size="medium"
              variant={activePanel === "publication" ? "contained" : "outlined"}
              startIcon={<MenuBookIcon />}
              onClick={() => setActivePanel("publication")}
              sx={{
                py: 1.3,
                borderRadius: 2,
                justifyContent: "flex-start"
              }}
            >
              Publication
            </Button>

            <Button
              size="medium"
              variant={activePanel === "period" ? "contained" : "outlined"}
              startIcon={<EventIcon />}
              onClick={() => setActivePanel("period")}
              sx={{
                py: 1.3,
                borderRadius: 2,
                justifyContent: "flex-start"
              }}
            >
              Period
            </Button>

            <Button
              size="medium"
              variant={activePanel === "book" ? "contained" : "outlined"}
              startIcon={<TagIcon />}
              onClick={() => setActivePanel("book")}
              sx={{
                py: 1.3,
                borderRadius: 2,
                justifyContent: "flex-start"
              }}
            >
              Book Code
            </Button>
          </Stack>
        </Grid>

        {/* RIGHT PANEL */}
        <Grid item xs={12} md={9}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>

            {/* SHOW BOOK OPTION */}
            <Card sx={{ borderRadius: 3, mb: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography fontWeight={700} fontSize={16}>
                  Show Books ?
                </Typography>

                <RadioGroup
                  row
                  value={showBooks}
                  onChange={(e) => setShowBooks(e.target.value)}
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
              </CardContent>
            </Card>

            {renderPanel()}

            <Divider sx={{ my: 3 }} />

            {/* BUTTONS */}
            <Box display="flex" justifyContent="center" gap={3}>
              <Button
                variant="contained"
                size="medium"
                startIcon={<PrintIcon />}
                onClick={() =>
                  navigate("/sales-bookwise-partywise-print")
                }
                sx={{ px: 5 }}
              >
                Print
              </Button>

              <Button
                variant="contained"
                color="error"
                size="medium"
                startIcon={<CloseIcon />}
                onClick={() => navigate(-1)}
                sx={{ px: 5 }}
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
