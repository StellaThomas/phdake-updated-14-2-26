import React from "react";
import { Box, Typography, Button } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import { useLocation } from "react-router-dom";

function TDSCertificatePrint() {
  const { state } = useLocation() || {};
  const { startDate, endDate, party } = state || {};

  return (
    <Box sx={{ bgcolor: "#e9edf3", minHeight: "100vh", py: 3 }}>

      {/* A4 PAGE */}
      <Box id="print-area" sx={{
        width: "210mm",
        minHeight: "297mm",
        mx: "auto",
        bgcolor: "#fff",
        px: "18mm",
        py: "15mm",
        boxShadow: "0 0 25px rgba(0,0,0,0.15)",
        fontFamily: '"Times New Roman", serif'
      }}>

        <Typography align="center" fontWeight={700}>
          FORM NO. 16 A
        </Typography>

        <Typography align="center" fontSize={12}>
          Certificate of deduction of tax at source
        </Typography>

        <Box mt={3} border="1px solid #000" p={2}>
          <Typography fontSize={12}>
            Deductor : Phadke Prakashan, Kolhapur
          </Typography>

          <Typography fontSize={12}>
            Payee : {party || "__________"}
          </Typography>

          <Typography fontSize={12}>
            Period : {startDate} to {endDate}
          </Typography>
        </Box>

        <Box mt={3} border="1px solid #000" p={2}>
          <Typography fontWeight={700} fontSize={12} mb={1}>
            Payment Details
          </Typography>

          <table width="100%" style={{ fontSize: 12 }}>
            <thead>
              <tr>
                <th align="left">Amount</th>
                <th align="left">TDS</th>
                <th align="left">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>________</td>
                <td>________</td>
                <td>________</td>
              </tr>
            </tbody>
          </table>
        </Box>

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

export default TDSCertificatePrint;
