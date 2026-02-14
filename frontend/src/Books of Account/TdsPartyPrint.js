import React from "react";
import { Box, Typography, Button, Divider } from "@mui/material";
import PrintIcon from "@mui/icons-material/Print";
import { useLocation } from "react-router-dom";

function TdsPartyPrint() {
  const { state } = useLocation() || {};
  const { startDate="", endDate="", rows=[] } = state || {};

  return (
    <Box sx={{ bgcolor:"#eef1f6", minHeight:"100vh", py:3 }}>

      {/* ===== PRINT SHEET ===== */}
      <Box id="print-area" sx={{
        width:"210mm",
        minHeight:"297mm",
        mx:"auto",
        bgcolor:"#fff",
        px:"18mm",
        py:"14mm",
        boxShadow:"0 0 24px rgba(0,0,0,0.18)",
        fontFamily:'"Times New Roman", serif',
        fontSize:13
      }}>

        {/* HEADER */}
        <Typography align="center" fontWeight={700} fontSize={18}>
          Phadke Prakashan, Kolhapur
        </Typography>

        <Typography align="center" fontSize={15} fontWeight={600}>
          List of Parties whose TDS deducted / not deducted
        </Typography>

        <Typography align="center" fontSize={12}>
          From {startDate} to {endDate}
        </Typography>

        <Typography align="right" fontSize={11}>
          Page 1 of 1
        </Typography>

        <Divider sx={{ my:1, borderColor:"#000" }} />

        {/* TABLE */}
        <table width="100%" style={{ borderCollapse:"collapse" }}>
          <thead>
            <tr style={{
              borderTop:"1px solid #000",
              borderBottom:"1px solid #000"
            }}>
              <th align="left">Sr. No.</th>
              <th align="left">Party Name</th>
              <th align="right">Amount Credited</th>
              <th align="right">TDS Deducted</th>
            </tr>
          </thead>

          <tbody>

            {/* Backend rows */}
            {rows.length === 0 && (
              <tr>
                <td colSpan="4" style={{ padding:20, textAlign:"center" }}>
                  Data will come from backend
                </td>
              </tr>
            )}

            {rows.map((r,i)=>(
              <tr key={i}>
                <td>{r.srNo}</td>
                <td>{r.partyName}</td>
                <td align="right">{r.amount}</td>
                <td align="right">{r.tds}</td>
              </tr>
            ))}

          </tbody>
        </table>

        <Box mt={6} fontSize={11}>
          Generated on: {new Date().toLocaleString()}
        </Box>

      </Box>

      {/* PRINT BUTTON */}
      <Box textAlign="center" mt={3}>
        <Button
          variant="contained"
          startIcon={<PrintIcon />}
          onClick={()=>window.print()}
        >
          Print
        </Button>
      </Box>

      {/* PRINT CSS */}
      <style>{`
        @page { size:A4; margin:10mm; }
        @media print {
          body * { visibility:hidden; }
          #print-area, #print-area * { visibility:visible; }
          #print-area { position:absolute; left:0; top:0; width:210mm; }
        }
      `}</style>

    </Box>
  );
}

export default TdsPartyPrint;
