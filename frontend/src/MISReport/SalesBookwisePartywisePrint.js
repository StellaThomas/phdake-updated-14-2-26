import {
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Divider,
  Button
} from "@mui/material";

import PrintIcon from "@mui/icons-material/Print";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

export default function SalesBookwisePartywisePrint() {
  const navigate = useNavigate();

  const handlePrint = () => window.print();

  return (
    <Box sx={{ p: 3, background: "#e5e7eb", minHeight: "100vh" }}>

      {/* ===== PRINT SHEET ===== */}

      <Paper
        sx={{
          maxWidth: 900,
          mx: "auto",
          p: 5,
          borderRadius: 3,
          boxShadow: 6,
          background: "#fff"
        }}
      >

        {/* ===== HEADER ===== */}

        <Typography align="center" fontWeight={900} fontSize={22}>
          PHADKE BOOK HOUSE
        </Typography>

        <Typography align="center" fontSize={14} sx={{ mt: 1, fontWeight: 600 }}>
          Sales Bookwise Partywise Report
        </Typography>

        <Typography align="center" fontSize={12} color="text.secondary" sx={{ mt: 0.5 }}>
          Selected Party • Date Range • Book Code
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* ===== TABLE ===== */}

        <Table size="small">

          <TableHead>
            <TableRow sx={{ background: "#f3f4f6" }}>
              <TableCell sx={{ fontWeight: 700 }}>Particulars</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Sale</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Sale Return</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Net Sale</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {/* ===== PARTY HEADING — CENTERED ===== */}

            <TableRow>
              <TableCell colSpan={4} align="center" sx={{ py: 2 }}>
                <Typography fontWeight={800} fontSize={15}>
                  AJARA HIGHSCHOOL, AJARA
                </Typography>
              </TableCell>
            </TableRow>

            {/* ===== BOOK LINE ===== */}

            <TableRow>
              <TableCell sx={{ pl: 4 }}>
                Book Line Description Preview
              </TableCell>
              <TableCell align="right">43</TableCell>
              <TableCell align="right">0</TableCell>
              <TableCell align="right">43</TableCell>
            </TableRow>

            {/* ===== TOTAL ROW ===== */}

            <TableRow>
              <TableCell sx={{ pl: 4, fontWeight: 800 }}>
                Total
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>43</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>0</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>43</TableCell>
            </TableRow>

          </TableBody>
        </Table>

      </Paper>

      {/* ===== ACTION BUTTONS (NOT PRINTED) ===== */}

      <Box
        display="flex"
        justifyContent="center"
        gap={3}
        mt={3}
        sx={{ "@media print": { display: "none" } }}
      >
        <Button
          variant="contained"
          size="large"
          startIcon={<PrintIcon />}
          onClick={handlePrint}
          sx={{ px: 5, fontWeight: 700 }}
        >
          Print
        </Button>

        <Button
          variant="contained"
          size="large"
          color="error"
          startIcon={<CloseIcon />}
          onClick={() => navigate(-1)}
          sx={{ px: 5, fontWeight: 700 }}
        >
          Close
        </Button>
      </Box>

    </Box>
  );
}
