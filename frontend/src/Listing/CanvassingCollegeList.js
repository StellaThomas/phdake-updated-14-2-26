// import { useState } from "react";
// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   Stack,
//   Divider
// } from "@mui/material";

// import PrintIcon from "@mui/icons-material/Print";
// import CloseIcon from "@mui/icons-material/Close";
// import { useNavigate } from "react-router-dom";

// export default function CanvassingCollegeList() {
//   const navigate = useNavigate();

//   const [city, setCity] = useState("");
//   const [college, setCollege] = useState("");

//   const handlePrint = () => {
//     navigate("/canvassing-college-list-print", {
//       state: { city, college }
//     });
//   };

//   return (
//     <Box
//       sx={{
//         p: 4,
//         background: "#f4f6f8",
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "flex-start"
//       }}
//     >
//       <Paper
//         elevation={6}
//         sx={{
//           width: 600,
//           p: 5,
//           borderRadius: 4
//         }}
//       >
//         {/* ===== TITLE ===== */}

//         <Typography variant="h4" fontWeight={700} mb={1}>
//           Canvassing College List
//         </Typography>

//         <Typography color="text.secondary" mb={3}>
//           Filter and print canvassing college / school report
//         </Typography>

//         <Divider sx={{ mb: 4 }} />

//         {/* ===== VERTICAL FORM ===== */}

//         <Stack spacing={4}>
//           <TextField
//             label="City / District"
//             fullWidth
//             size="medium"
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//           />

//           <TextField
//             label="College / School"
//             fullWidth
//             size="medium"
//             value={college}
//             onChange={(e) => setCollege(e.target.value)}
//           />
//         </Stack>

//         {/* ===== CENTER BUTTONS ===== */}

//         <Stack
//           direction="row"
//           spacing={4}
//           justifyContent="center"
//           mt={6}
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
  TextField,
  Button,
  Stack
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function CanvassingCollegeList() {
  const navigate = useNavigate();

  const [city, setCity] = useState("");
  const [college, setCollege] = useState("");

  const handlePrint = () => {
    navigate("/canvassing-college-list-print", {
      state: { city, college }
    });
  };

  const card = {
    width: 480,
    p: 3,
    borderRadius: 3,
    boxShadow: "0 4px 14px rgba(0,0,0,0.08)"
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#eef2f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <Paper sx={card}>

        {/* TITLE */}
        <Typography variant="h6" fontWeight={600} mb={2}>
          Canvassing College List
        </Typography>

        {/* FORM */}
        <Stack spacing={2}>
          <TextField
            label="City / District"
            size="small"
            fullWidth
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <TextField
            label="College / School"
            size="small"
            fullWidth
            value={college}
            onChange={(e) => setCollege(e.target.value)}
          />
        </Stack>

        {/* BUTTONS */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="center"
          mt={3}
        >
          <Button
            variant="contained"
            startIcon={<PrintIcon />}
            onClick={handlePrint}
            sx={{ px: 4, fontWeight: 600 }}
          >
            Print
          </Button>

          <Button
            variant="contained"
            color="error"
            startIcon={<CloseIcon />}
            onClick={() => navigate(-1)}
            sx={{ px: 4, fontWeight: 600 }}
          >
            Close
          </Button>
        </Stack>

      </Paper>
    </Box>
  );
}
