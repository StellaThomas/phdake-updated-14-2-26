import React from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  AppBar,
  Toolbar
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

function TDSMasterListingPrint() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { startDate, endDate } = state || {};

  const rows = [
    { sr: 1, head: "BOOK PRINTING CHARGES", section: "194C", sur: "0.75%", net: "0.75%", acc: "INCOME TAX ON LABOUR (T.D.S.)" },
    { sr: 2, head: "BINDING CHARGES", section: "194C", sur: "0.75%", net: "0.75%", acc: "INCOME TAX ON LABOUR (T.D.S.)" },
    { sr: 3, head: "DESIGN CHARGES", section: "194J", sur: "7.50%", net: "7.50%", acc: "INCOME TAX ON LABOUR (T.D.S.)" },
    { sr: 4, head: "ADVERTISEMENT", section: "94C", sur: "2%", net: "2%", acc: "INCOME TAX ON LABOUR (T.D.S.)" },
    { sr: 5, head: "ROYALTY", section: "194J", sur: "10%", net: "10%", acc: "INCOME TAX ON ROYALTY (T.D.S.)" }
  ];

  const handlePrint = () => window.print();
  const handleClose = () => navigate(-1);

  return (
    <Box sx={{ minHeight: "100vh", background: "#eef2f7" }}>

      {/* NAVBAR */}
      <AppBar
        position="static"
        className="no-print"
        sx={{ background: "linear-gradient(90deg,#0d47a1,#1976d2)" }}
      >
        <Toolbar>
          <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>
            TDS Master Listing
          </Typography>

          <Button color="inherit" onClick={handleClose}>
            Close
          </Button>
        </Toolbar>
      </AppBar>

      {/* REPORT PAPER */}
      <Box py={5}>
        <Paper
          elevation={8}
          sx={{
            width: 1050,
            mx: "auto",
            p: 5,
            borderRadius: 3
          }}
        >

          <Typography variant="h5" textAlign="center" fontWeight={800}>
            Phadke Prakashan, Kolhapur
          </Typography>

          <Typography textAlign="center" mt={1} mb={2} fontSize={18}>
            TDS Master Listing
          </Typography>

          <Typography textAlign="center" color="text.secondary" mb={3}>
            Period : {startDate} to {endDate}
          </Typography>

          <Box borderTop="2px dashed #999" mb={2} />

          {/* TABLE */}
          <Box component="table" width="100%" sx={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f1f4f9" }}>
                <th style={th}>Sr</th>
                <th style={th}>TDS Head</th>
                <th style={th}>TDS Section</th>
                <th style={th}>TDS Surcharge %</th>
                <th style={th}>Net %</th>
                <th style={th}>Account Head</th>
              </tr>
            </thead>

            <tbody>
              {rows.map(r => (
                <tr key={r.sr}>
                  <td style={td}>{r.sr}</td>
                  <td style={td}>{r.head}</td>
                  <td style={td}>{r.section}</td>
                  <td style={td}>{r.sur}</td>
                  <td style={td}>{r.net}</td>
                  <td style={td}>{r.acc}</td>
                </tr>
              ))}
            </tbody>
          </Box>

          <Box borderBottom="2px dashed #999" mt={3} />

          <Typography mt={3} fontSize={13} color="text.secondary">
            Generated on : {new Date().toLocaleString()}
          </Typography>

        </Paper>

        {/* PRINT BUTTON */}
        <Box textAlign="center" mt={4} className="no-print">
          <Button
            variant="contained"
            size="large"
            sx={{ px: 6, fontWeight: 700 }}
            onClick={handlePrint}
          >
            PRINT NOW
          </Button>
        </Box>
      </Box>

      <style>
        {`
          @media print {
            .no-print { display: none; }
            body { background: white; }
          }
        `}
      </style>

    </Box>
  );
}

const th = { border: "1px solid #cfd8dc", padding: 8, textAlign: "left" };
const td = { border: "1px solid #e0e0e0", padding: 8 };

export default TDSMasterListingPrint;
