import React from "react";
import { Box, Typography, Button } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import { useLocation } from "react-router-dom";

function YearlyTDSRegisterPrint() {
  const { state } = useLocation() || {};
  const { startDate, endDate } = state || {};

  const rows = []; // backend later

  return (
    <Box sx={{
      bgcolor: "#e6eaf1",
      minHeight: "100vh",
      py: 3,
      fontFamily: '"Times New Roman", serif'
    }}>

      <Box id="print-area" sx={{
        width: "210mm",
        minHeight: "297mm",
        mx: "auto",
        bgcolor: "#fff",
        px: "18mm",
        py: "14mm",
        boxShadow: "0 0 25px rgba(0,0,0,0.15)"
      }}>

        {/* ===== HEADER ===== */}
        <Typography align="center" fontSize={18} fontWeight={700}>
          Phadke Prakashan, Kolhapur.
        </Typography>

        <Typography align="center" fontSize={14} mt={1}>
          Yearly TDS Register
        </Typography>

        <Box sx={{ borderBottom: "2px dashed #000", my: 2 }} />

        {/* ===== TABLE ===== */}
        <table width="100%" style={{ borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ borderBottom: "1px dashed #000" }}>
              <th align="left">Sr No</th>
              <th align="left">PAN #</th>
              <th align="left">Name of the Account</th>
              <th align="left">Address</th>
              <th align="left">Type of Payee</th>
            </tr>
          </thead>

          <tbody>

            {/* backend rows here */}
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.sr}</td>
                <td>{r.pan}</td>
                <td>{r.name}</td>
                <td>{r.address}</td>
                <td>{r.type}</td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: 20, textAlign: "center" }}>
                  Backend data will render here
                </td>
              </tr>
            )}

          </tbody>
        </table>

        <Box sx={{ borderBottom: "2px dashed #000", mt: 3 }} />

      </Box>

      {/* ===== PRINT BUTTON ===== */}
      <Box textAlign="center" mt={3}>
        <Button variant="contained" startIcon={<PrintIcon />}
          onClick={() => window.print()}>
          Print
        </Button>
      </Box>

      {/* ===== PRINT CSS ===== */}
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

export default YearlyTDSRegisterPrint;
