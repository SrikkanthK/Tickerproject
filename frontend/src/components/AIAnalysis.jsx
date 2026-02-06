import { useState } from "react";
import API from "../api";
import { Button, Card, CardContent, Typography } from "@mui/material";

export default function AIAnalysis({ ticker }) {
  const [result, setResult] = useState(null);

  const analyze = () => {
    API.post(`/api/stocks/${ticker}/analyze`)
      .then(res => setResult(res.data));
  };

  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Button variant="contained" onClick={analyze}>
          🔍 Analyze with AI
        </Button>

        {result && (
          <>
            <Typography>📊 Trend: {result.trend}</Typography>
            <Typography>⚠️ Risk: {result.risk_level}</Typography>
            <Typography>💡 Action: {result.suggested_action}</Typography>
            <Typography variant="caption">
              {result.disclaimer}
            </Typography>
          </>
        )}
      </CardContent>
    </Card>
  );
}
