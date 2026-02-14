import React from "react";
import { Box, Typography, Button } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import { useLocation } from "react-router-dom";

function PurchaseReturnDebitNoteRegisterPrint() {
  const { state } = useLocation() || {};
  const { startDate, endDate } = state || {};

  const rows = []; // backend data later

  return (
    <Box sx={{ bgcolor: "#e9edf3", minHeight: "100vh", py: 4 }}>

      <Box
        id="print-area"
        sx={{
          width: "210mm",
          minHeight: "297mm",
          mx: "auto",
          bgcolor: "#fff",
          px: "18mm",
          py: "14mm",
          boxShadow: "0 0 24px rgba(0,0,0,0.18)",
          fontFamily: '"Times New Roman", serif',
          fontSize: 13
        }}
      >

        {/* HEADER */}
        <Typography align="center" fontWeight={700} fontSize={16}>
          Phadke Prakashan, Kolhapur.
        </Typography>

        <Typography align="center" letterSpacing={5} mt={0.5}>
          PURCHASE RETURN DEBIT NOTE REGISTER
        </Typography>

        <Typography align="center" fontSize={12} mt={0.5}>
          From {startDate} to {endDate}
        </Typography>

        <Typography align="right" fontSize={12}>
          Page 1 of 1
        </Typography>

        <Box borderTop="2px solid #000" mt={1.5} />

        {/* TABLE */}
        <table width="100%" style={{ borderCollapse: "collapse", marginTop: 10 }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #000" }}>
              <th align="left">Entry No</th>
              <th align="left">Account Name</th>
              <th align="left">Particulars</th>
              <th align="right">Debit</th>
              <th align="right">Credit</th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan="5" style={{ paddingTop: 60, textAlign: "center", color: "#666" }}>
                  (Purchase return debit note data will come from backend)
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <Box borderTop="2px solid #000" mt={4} />

      </Box>

      {/* PRINT BUTTON */}
      <Box textAlign="center" mt={3}>
        <Button
          variant="contained"
          startIcon={<PrintIcon />}
          onClick={() => window.print()}
        >
          Print
        </Button>
      </Box>

      {/* PRINT CSS */}
      <style>{`
        @page { size: A4; margin: 10mm; }

        @media print {
          body * { visibility: hidden; }
          #print-area, #print-area * { visibility: visible; }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm;
            box-shadow: none;
          }
        }
      `}</style>
    </Box>
  );
}

export default PurchaseReturnDebitNoteRegisterPrint;
