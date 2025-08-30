import { useState, useEffect } from 'react'
import './App.css'
import { ActivityIndicator, type ActivityStatus } from "./ActivityIndicator";
import { Card, CardContent, CircularProgress, Typography, Button, List, ListItem, Fade } from "@mui/material";
import { motion } from "framer-motion";

function App() {
  const [status, setStatus] = useState<ActivityStatus>("loading");
  const [data, setData] = useState<string[] | null>(null);

  useEffect(() => {
    // Fake API call
    setTimeout(() => {
      const success = Math.random() > 0.3;
      if (success) {
        setData(["Apples","Bananas", "Grapes"]);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    }, 1500);
  }, []);

  return (
    <><h1>Reusable Activity Indicator Demo</h1>
      <div>
        <ActivityIndicator
          status={status}
          loading={
            <Card elevation={3} sx={{ textAlign: "center", p: 4 }}>
              <CardContent>
                <CircularProgress size={40} />
                <Typography variant="body1" sx={{ mt: 2 }}>
                  Loading your fruits...
                </Typography>
              </CardContent>
            </Card>
          }
          error={
            <Card elevation={3} sx={{ textAlign: "center", p: 4 }}>
              <CardContent>
                <Typography variant="h6" color="error" gutterBottom>
                  ❌ Failed to load fruits.
                </Typography>
                <Button variant="outlined" color="error" onClick={() => window.location.reload()}>
                  Retry
                </Button>
              </CardContent>
            </Card>
          }
          empty={
            <Card elevation={3} sx={{ textAlign: "center", p: 4 }}>
              <CardContent>
                <Typography variant="body1">🍌 No fruits available.</Typography>
              </CardContent>
            </Card>
          }
        >
          {/* Rendered only when idle */}
          {data && data.length > 0 ? (
            <Fade in>
              <List
                component={motion.ul}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {data.map((item) => (
                  <ListItem
                    key={item}
                    component={motion.li}
                  // whileHover={{ scale: 1.02 }}
                  // whileTap={{ scale: 0.98 }}
                  >
                    {item}
                  </ListItem>
                ))}
              </List>
            </Fade>
          ) : (
            <ActivityIndicator status="empty" empty="No fruits found" />
          )}
        </ActivityIndicator>

      </div>
    </>
  )
}

export default App
