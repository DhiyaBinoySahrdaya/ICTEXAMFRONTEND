import React, { useState } from "react";
import { Container, Typography } from "@mui/material";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";

function App() {
  const [refresh, setRefresh] = useState(false);

  const handleBookAdded = () => {
    setRefresh(!refresh); // trigger BookList to re-fetch
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        📚 Book Inventory
      </Typography>

      {/* Pass onBookAdded to refresh table after adding */}
      <AddBookForm onBookAdded={handleBookAdded} />

      {/* Refresh BookList when refresh value changes */}
      <BookList refresh={refresh} />
    </Container>
  );
}

export default App;

