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
//   Divider,
//   Stack
// } from "@mui/material";
// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";
// import { useNavigate } from "react-router-dom";

// export default function MisBookListing({
//   publications = [],
//   bookGroups = [],
//   standards = [],
//   paperSizes = [],
//   presses = []
// }) {
//   const navigate = useNavigate();

//   const [publication, setPublication] = useState("");
//   const [bookGroup, setBookGroup] = useState("");
//   const [standard, setStandard] = useState("");
//   const [paperSize, setPaperSize] = useState("");
//   const [press, setPress] = useState("");

//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");

//   const [printConsumption, setPrintConsumption] = useState(false);
//   const [paperWastage, setPaperWastage] = useState("");
//   const [bookCode, setBookCode] = useState("");
//   const [pressDateWise, setPressDateWise] = useState(false);

//   const handlePrint = () => {
//     window.print();
//   };

//   return (
//     <Box sx={{ p: 4, background: "#eef2f6", minHeight: "100vh" }}>

//       {/* ================= HEADER ================= */}

//       <Typography variant="h4" fontWeight={800} mb={3}>
//         MIS • Book Listing
//       </Typography>

//       <Paper
//         elevation={6}
//         sx={{
//           p: 4,
//           borderRadius: 3,
//           maxWidth: 720,
//           background: "#fff"
//         }}
//       >

//         {/* ================= VERTICAL FILTER FIELDS ================= */}

//         <Stack spacing={3}>

//           <TextField
//             select
//             fullWidth
//             label="Publication"
//             value={publication}
//             onChange={e => setPublication(e.target.value)}
//           >
//             {publications.map(p => (
//               <MenuItem key={p.id} value={p.name}>{p.name}</MenuItem>
//             ))}
//           </TextField>

//           <TextField
//             select
//             fullWidth
//             label="Book Group"
//             value={bookGroup}
//             onChange={e => setBookGroup(e.target.value)}
//           >
//             {bookGroups.map(g => (
//               <MenuItem key={g.id} value={g.name}>{g.name}</MenuItem>
//             ))}
//           </TextField>

//           <TextField
//             select
//             fullWidth
//             label="Book Standard"
//             value={standard}
//             onChange={e => setStandard(e.target.value)}
//           >
//             {standards.map(s => (
//               <MenuItem key={s.id} value={s.name}>{s.name}</MenuItem>
//             ))}
//           </TextField>

//           <TextField
//             select
//             fullWidth
//             label="Paper Size"
//             value={paperSize}
//             onChange={e => setPaperSize(e.target.value)}
//           >
//             {paperSizes.map(ps => (
//               <MenuItem key={ps.id} value={ps.name}>{ps.name}</MenuItem>
//             ))}
//           </TextField>

//           <TextField
//             select
//             fullWidth
//             label="Press"
//             value={press}
//             onChange={e => setPress(e.target.value)}
//           >
//             {presses.map(pr => (
//               <MenuItem key={pr.id} value={pr.name}>{pr.name}</MenuItem>
//             ))}
//           </TextField>

//         </Stack>

//         {/* ================= DATE BOX ================= */}

//         <Paper
//           variant="outlined"
//           sx={{ mt: 4, p: 3, borderRadius: 2, background: "#f9fbfd" }}
//         >
//           <Typography fontWeight={700} mb={2}>
//             Publication Date
//           </Typography>

//           <Grid container spacing={3}>
//             <Grid item xs={12} md={6}>
//               <TextField
//                 type="date"
//                 label="Start Date"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//                 value={startDate}
//                 onChange={e => setStartDate(e.target.value)}
//               />
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <TextField
//                 type="date"
//                 label="End Date"
//                 fullWidth
//                 InputLabelProps={{ shrink: true }}
//                 value={endDate}
//                 onChange={e => setEndDate(e.target.value)}
//               />
//             </Grid>
//           </Grid>
//         </Paper>

//         {/* ================= PRINT CONSUMPTION BOX ================= */}

//         <Paper
//           variant="outlined"
//           sx={{ mt: 3, p: 3, borderRadius: 2, background: "#f9fbfd" }}
//         >

//           <FormControlLabel
//             control={
//               <Checkbox
//                 checked={printConsumption}
//                 onChange={e => setPrintConsumption(e.target.checked)}
//               />
//             }
//             label="Print Consumption?"
//           />

//           <Divider sx={{ my: 2 }} />

//           <Grid container spacing={3}>
//             <Grid item xs={12} md={6}>
//               <TextField
//                 label="Paper Wastage %"
//                 fullWidth
//                 value={paperWastage}
//                 onChange={e => setPaperWastage(e.target.value)}
//               />
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <TextField
//                 label="Book Code"
//                 fullWidth
//                 value={bookCode}
//                 onChange={e => setBookCode(e.target.value)}
//               />
//             </Grid>
//           </Grid>

//           <Box mt={2}>
//             <FormControlLabel
//               control={
//                 <Checkbox
//                   checked={pressDateWise}
//                   onChange={e => setPressDateWise(e.target.checked)}
//                 />
//               }
//               label="Press wise — Date wise Report"
//             />
//           </Box>

//         </Paper>

//         {/* ================= BUTTONS ================= */}

//         <Stack
//           direction="row"
//           spacing={3}
//           justifyContent="center"
//           mt={5}
//           sx={{ "@media print": { display: "none" } }}
//         >
//           <Button
//             variant="contained"
//             size="large"
//             startIcon={<PrintIcon />}
//             onClick={handlePrint}
//             sx={{ px: 6, borderRadius: 2 }}
//           >
//             Print
//           </Button>

//           <Button
//             variant="contained"
//             color="error"
//             size="large"
//             startIcon={<CloseIcon />}
//             onClick={() => navigate(-1)}
//             sx={{ px: 6, borderRadius: 2 }}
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
  TextField,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Button,
  Divider,
  Stack
} from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function MisBookListing({
  publications = [],
  bookGroups = [],
  standards = [],
  paperSizes = [],
  presses = []
}) {
  const navigate = useNavigate();

  const [publication, setPublication] = useState("");
  const [bookGroup, setBookGroup] = useState("");
  const [standard, setStandard] = useState("");
  const [paperSize, setPaperSize] = useState("");
  const [press, setPress] = useState("");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [printConsumption, setPrintConsumption] = useState(false);
  const [paperWastage, setPaperWastage] = useState("");
  const [bookCode, setBookCode] = useState("");
  const [pressDateWise, setPressDateWise] = useState(false);

  const handlePrint = () => window.print();

  const tf = { size: "small", fullWidth: true };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#eef2f6", pt: 2 }}>
      <Box width={560} mx="auto">

        {/* HEADER */}
        <Typography variant="h5" fontWeight={600} mb={2}>
          MIS • Book Listing
        </Typography>

        <Paper sx={{ p: 2.5, borderRadius: 3, boxShadow: 3 }}>

          {/* FILTER FIELDS */}
          <Stack spacing={2}>
            <TextField select label="Publication" {...tf}
              value={publication}
              onChange={e => setPublication(e.target.value)}>
              <MenuItem value="">Select</MenuItem>
              {publications.map(p => (
                <MenuItem key={p.id} value={p.name}>{p.name}</MenuItem>
              ))}
            </TextField>

            <TextField select label="Book Group" {...tf}
              value={bookGroup}
              onChange={e => setBookGroup(e.target.value)}>
              <MenuItem value="">Select</MenuItem>
              {bookGroups.map(g => (
                <MenuItem key={g.id} value={g.name}>{g.name}</MenuItem>
              ))}
            </TextField>

            <TextField select label="Book Standard" {...tf}
              value={standard}
              onChange={e => setStandard(e.target.value)}>
              <MenuItem value="">Select</MenuItem>
              {standards.map(s => (
                <MenuItem key={s.id} value={s.name}>{s.name}</MenuItem>
              ))}
            </TextField>

            <TextField select label="Paper Size" {...tf}
              value={paperSize}
              onChange={e => setPaperSize(e.target.value)}>
              <MenuItem value="">Select</MenuItem>
              {paperSizes.map(ps => (
                <MenuItem key={ps.id} value={ps.name}>{ps.name}</MenuItem>
              ))}
            </TextField>

            <TextField select label="Press" {...tf}
              value={press}
              onChange={e => setPress(e.target.value)}>
              <MenuItem value="">Select</MenuItem>
              {presses.map(pr => (
                <MenuItem key={pr.id} value={pr.name}>{pr.name}</MenuItem>
              ))}
            </TextField>
          </Stack>

          {/* DATE BOX */}
          <Paper variant="outlined"
            sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "#fafcff" }}>

            <Typography fontWeight={600} mb={1} fontSize={14}>
              Publication Date
            </Typography>

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField type="date" label="Start"
                  {...tf}
                  InputLabelProps={{ shrink: true }}
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField type="date" label="End"
                  {...tf}
                  InputLabelProps={{ shrink: true }}
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                />
              </Grid>
            </Grid>
          </Paper>

          {/* CONSUMPTION BOX */}
          <Paper variant="outlined"
            sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "#fafcff" }}>

            <FormControlLabel
              control={
                <Checkbox size="small"
                  checked={printConsumption}
                  onChange={e => setPrintConsumption(e.target.checked)}
                />
              }
              label="Print Consumption"
            />

            <Divider sx={{ my: 1 }} />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="Paper Wastage %"
                  {...tf}
                  value={paperWastage}
                  onChange={e => setPaperWastage(e.target.value)}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField label="Book Code"
                  {...tf}
                  value={bookCode}
                  onChange={e => setBookCode(e.target.value)}
                />
              </Grid>
            </Grid>

            <FormControlLabel
              sx={{ mt: 1 }}
              control={
                <Checkbox size="small"
                  checked={pressDateWise}
                  onChange={e => setPressDateWise(e.target.checked)}
                />
              }
              label="Press wise — Date wise"
            />
          </Paper>

          {/* BUTTONS */}
          <Stack direction="row"
            spacing={2}
            justifyContent="center"
            mt={3}
            sx={{ "@media print": { display: "none" } }}>

            <Button variant="contained"
              size="medium"
              startIcon={<PrintIcon />}
              onClick={handlePrint}
              sx={{ px: 4, fontWeight: 600 }}>
              Print
            </Button>

            <Button variant="contained"
              color="error"
              size="medium"
              startIcon={<CloseIcon />}
              onClick={() => navigate(-1)}
              sx={{ px: 4, fontWeight: 600 }}>
              Close
            </Button>
          </Stack>

        </Paper>
      </Box>
    </Box>
  );
}

