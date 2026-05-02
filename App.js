import { useEffect, useState } from "react";
import {
  Container,
  Select,
  MenuItem,
  Card,
  CardContent,
  Typography
} from "@mui/material";

const API = "https://corsproxy.io/?http://20.207.122.201/evaluation-service/notifications";

function App() {
  const [data, setData] = useState([]);
  const [type, setType] = useState("");

  useEffect(() => {
    fetchData();
  }, [type]);

  const fetchData = async () => {
    try {
      let url = API;

      if (type) {
        url += `?notification_type=${type}`;
      }

      const res = await fetch(url, {
        headers: {
          Authorization: "Bearer test"
        }
      });

      const json = await res.json();
      setData(json.notifications || []);
    } catch (err) {
      setData([
        {
          notification_type: "Placement",
          message: "Amazon hiring",
          isRead: false
        },
        {
          notification_type: "Result",
          message: "Results announced",
          isRead: true
        },
        {
          notification_type: "Event",
          message: "Tech fest this weekend",
          isRead: false
        }
      ]);
    }
  };

  return (
    <Container style={{ marginTop: "20px" }}>
      <Typography variant="h4">Notifications</Typography>

      <Select
        value={type}
        onChange={(e) => setType(e.target.value)}
        displayEmpty
        style={{ marginTop: "20px", minWidth: "200px" }}
      >
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
      </Select>

      {data.map((n, i) => (
        <Card
          key={i}
          style={{
            marginTop: "10px",
            background: n.isRead ? "#ffffff" : "#e3f2fd"
          }}
        >
          <CardContent>
            <Typography variant="h6">
              {n.notification_type}
            </Typography>
            <Typography>
              {n.message}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}

export default App;