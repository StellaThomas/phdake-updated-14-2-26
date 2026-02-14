import React from "react";
import { Box, Typography, Button, Divider } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import { useLocation } from "react-router-dom";

function PurchaseRegisterMonthlySummaryPrint() {
  const { state } = useLocation() || {};
  const { startDate, endDate } = state || {};

  return (
    <Box sx={{
      bgcolor: "#e6eaf1",
      minHeight: "100vh",
      py: 3,
      fontFamily: '"Times New Roman", serif'
    }}>

      {/* ===== A4 PAGE ===== */}
      <Box id="print-area" sx={{
        width: "210mm",
        minHeight: "297mm",
        mx: "auto",
        bgcolor: "#fff",
        px: "18mm",
        py: "14mm",
        boxShadow: "0 0 25px rgba(0,0,0,0.15)"
      }}>

        {/* HEADER */}
        <Typography align="center" fontSize={18} fontWeight={700}>
          Phadke Prakashan, Kolhapur
        </Typography>

        <Typography align="center" fontSize={14} mt={0.5}>
          Purchase Register Monthly Summary
        </Typography>

        <Typography align="center" fontSize={12} mt={0.5}>
          From {startDate} to {endDate}
        </Typography>

        <Divider sx={{ my: 2, borderColor: "#000" }} />

        {/* TABLE */}
        <table width="100%" style={{ borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #000" }}>
              <th align="left">Type Of Purchase</th>
              <th align="right">Basic</th>
              <th align="right">Sales Tax</th>
              <th align="right">Other</th>
              <th align="right">Total</th>
            </tr>
          </thead>

          <tbody>

            {/* ===== MONTH GROUP SAMPLE STRUCTURE ===== */}

            <tr>
              <td colSpan={5} style={{ paddingTop: 10, fontWeight: 700, textAlign: "center" }}>
                Apr-25
              </td>
            </tr>

            {/* backend rows will map here */}
            <tr>
              <td>GST 12%</td>
              <td align="right">—</td>
              <td align="right">—</td>
              <td align="right">—</td>
              <td align="right">—</td>
            </tr>

            <tr>
              <td>GST 18%</td>
              <td align="right">—</td>
              <td align="right">—</td>
              <td align="right">—</td>
              <td align="right">—</td>
            </tr>

            <tr style={{ borderTop: "1px solid #000", borderBottom: "1px solid #000" }}>
              <td style={{ fontWeight: 700 }}>Total - Apr-25</td>
              <td align="right">—</td>
              <td align="right"></td>
              <td align="right"></td>
              <td align="right">—</td>
            </tr>

            {/* ===== NEXT MONTH BLOCK ===== */}

            <tr>
              <td colSpan={5} style={{ paddingTop: 12, fontWeight: 700, textAlign: "center" }}>
                May-25
              </td>
            </tr>

            <tr>
              <td colSpan={5} style={{ textAlign: "center", color: "#777", padding: 8 }}>
                Backend monthly grouped rows will render here
              </td>
            </tr>

          </tbody>
        </table>

      </Box>

      {/* PRINT BUTTON */}
      <Box textAlign="center" mt={3}>
        <Button variant="contained" startIcon={<PrintIcon />} onClick={() => window.print()}>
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

export default PurchaseRegisterMonthlySummaryPrint;
