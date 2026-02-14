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

export default function PartywiseSalesReceiptPrint() {
  const navigate = useNavigate();

  const handlePrint = () => window.print();

  return (
    <Box
      sx={{
        p: 3,
        background: "#e5e7eb",
        minHeight: "100vh"
      }}
    >
      {/* ===== PRINT SHEET ===== */}

      <Paper
        sx={{
          width: "900px",
          mx: "auto",
          p: 5,
          borderRadius: 2,
          boxShadow: 6,
          background: "#fff"
        }}
      >
        {/* ===== HEADER ===== */}

        <Typography align="center" fontWeight={800} fontSize={20}>
          PHADKE BOOK HOUSE
        </Typography>

        <Typography align="center" fontSize={14} fontWeight={700} mt={1}>
          Partywise Sales & Receipt Statement
        </Typography>

        <Typography align="center" fontSize={13} mt={1}>
          From 01-04-2025 To 31-03-2026
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* ===== TABLE ===== */}

        <Table size="small">

          <TableHead>
            <TableRow>
              <TableCell><b>Sr No</b></TableCell>
              <TableCell><b>Name Of Party</b></TableCell>
              <TableCell align="right"><b>OP Bal</b></TableCell>
              <TableCell align="right"><b>Bills</b></TableCell>
              <TableCell align="right"><b>Other</b></TableCell>
              <TableCell align="right"><b>Receipt</b></TableCell>
              <TableCell align="right"><b>Closing Bal</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

            {/* ===== DISTRICT GROUP ===== */}

            <TableRow>
              <TableCell colSpan={7} align="center">
                <b>Dist : NAGPUR</b>
              </TableCell>
            </TableRow>

            {/* ===== SAMPLE ROW STRUCTURE ===== */}

            <TableRow>
              <TableCell>1</TableCell>
              <TableCell>TAKALKHEDE SIR, KORADI</TableCell>
              <TableCell align="right">-577.00</TableCell>
              <TableCell align="right">1440.00</TableCell>
              <TableCell align="right">0.00</TableCell>
              <TableCell align="right">0.00</TableCell>
              <TableCell align="right">863.00</TableCell>
            </TableRow>

            {/* ===== SUBTOTAL ===== */}

            <TableRow>
              <TableCell colSpan={2}><b>Sub Total</b></TableCell>
              <TableCell align="right"><b>-577.00</b></TableCell>
              <TableCell align="right"><b>1440.00</b></TableCell>
              <TableCell />
              <TableCell />
              <TableCell align="right"><b>863.00</b></TableCell>
            </TableRow>

          </TableBody>
        </Table>

      </Paper>

      {/* ===== ACTION BUTTONS (HIDDEN IN PRINT) ===== */}

      <Box
        display="flex"
        justifyContent="center"
        gap={3}
        mt={3}
        sx={{ "@media print": { display: "none" } }}
      >
        <Button
          variant="contained"
          startIcon={<PrintIcon />}
          onClick={handlePrint}
          sx={{ px: 5 }}
        >
          Print
        </Button>

        <Button
          variant="contained"
          color="error"
          startIcon={<CloseIcon />}
          onClick={() => navigate(-1)}
          sx={{ px: 5 }}
        >
          Close
        </Button>
      </Box>

      {/* ===== PRINT CSS ===== */}

      <style>
        {`
          @media print {
            body {
              background: white;
            }
          }
        `}
      </style>
    </Box>
  );
}
