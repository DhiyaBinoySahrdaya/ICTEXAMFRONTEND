import React, { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  Button, Box, TextField, Typography, CircularProgress, Paper
} from "@mui/material";
import API from "../api";
import { toast } from "react-toastify";
import EditBookModal from "./EditBookModal";
import DeleteConfirmation from "./DeleteConfirmation";

export default function BookList({ refresh }) {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch all books
  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await API.get("/");
      setBooks(res.data);
      setFilteredBooks(res.data);
    } catch (error) {
      toast.error("Failed to fetch books");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [refresh]);

  // ✅ Search / Filter
  useEffect(() => {
    const filtered = books.filter(
      (b) =>
        b.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.genre.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBooks(filtered);
  }, [searchTerm, books]);

  // ✅ Handle Edit
  const handleEdit = (book) => {
    setSelectedBook(book);
    setEditOpen(true);
  };

  // ✅ Handle Delete
  const handleDelete = (book) => {
    setSelectedBook(book);
    setDeleteOpen(true);
  };

  // ✅ Confirm Delete
  const confirmDelete = async () => {
    try {
      await API.delete(`/${selectedBook._id}`);
      toast.success("Book deleted successfully!");
      setDeleteOpen(false);
      fetchBooks();
    } catch (error) {
      toast.error("Failed to delete book");
      console.error(error);
    }
  };

  return (
    <Paper sx={{ mt: 4, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        📖 Book List
      </Typography>

      {/* 🔍 Search Bar */}
      <TextField
        label="Search by Author or Genre"
        variant="outlined"
        size="small"
        fullWidth
        sx={{ mb: 2 }}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* 📊 Summary */}
      <Typography variant="subtitle1" sx={{ mb: 2 }}>
        Total Books: {books.length} | Out of Stock: {books.filter(b => b.stock === 0).length}
      </Typography>

      {/* ⏳ Loading State */}
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Author</TableCell>
              <TableCell>Genre</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Year</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredBooks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} align="center">
                  No books found.
                </TableCell>
              </TableRow>
            ) : (
              filteredBooks.map((book) => (
                <TableRow key={book._id}>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>{book.genre}</TableCell>
                  <TableCell>{book.price}</TableCell>
                  <TableCell>{book.stock}</TableCell>
                  <TableCell>{book.publishedYear}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Button
                        variant="outlined"
                        onClick={() => handleEdit(book)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleDelete(book)}
                      >
                        Delete
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      )}

      {/* ✏️ Edit Modal */}
      {selectedBook && (
        <EditBookModal
          open={editOpen}
          handleClose={() => setEditOpen(false)}
          book={selectedBook}
          onBookUpdated={fetchBooks}
        />
      )}

      {/* 🗑 Delete Confirmation */}
      {selectedBook && (
        <DeleteConfirmation
          open={deleteOpen}
          handleClose={() => setDeleteOpen(false)}
          onConfirm={confirmDelete}
          bookTitle={selectedBook.title}
        />
      )}
    </Paper>
  );
}
