import {
  Table, TableBody, TableCell, TableHead,
  TableRow, CircularProgress
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function StockTable({ stocks, loading }) {
  const navigate = useNavigate();

  if (loading) return <CircularProgress />;

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Ticker</TableCell>
          <TableCell>Company</TableCell>
          <TableCell>Price</TableCell>
          <TableCell>Change %</TableCell>
          <TableCell>Volume</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {stocks.map(stock => (
          <TableRow
            key={stock.ticker}
            hover
            onClick={() => navigate(`/stock/${stock.ticker}`)}
            style={{ cursor: "pointer" }}
          >
            <TableCell>{stock.ticker}</TableCell>
            <TableCell>{stock.company}</TableCell>
            <TableCell>{stock.price}</TableCell>
            <TableCell>{stock.change_percent}%</TableCell>
            <TableCell>{stock.volume}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
