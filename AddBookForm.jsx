import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import API from "../api";
import { toast } from "react-toastify";

export default function AddBookForm({ onBookAdded }) {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    publishedYear: "",
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!book.title || !book.author || !book.genre || !book.price) {
      toast.error("Please fill all required fields!");
      return;
    }

    try {
      await API.post("/", {
        ...book,
        price: Number(book.price),
        stock: Number(book.stock),
        publishedYear: Number(book.publishedYear),
      });
      toast.success("Book added successfully!");
      setBook({
        title: "",
        author: "",
        genre: "",
        price: "",
        stock: "",
        publishedYear: "",
      });
      onBookAdded(); // Refresh book list
    } catch (error) {
      toast.error("Failed to add book");
      console.error(error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      <Typography variant="h6" sx={{ width: '100%' }}>Add New Book</Typography>
      <TextField label="Title" name="title" value={book.title} onChange={handleChange} required />
      <TextField label="Author" name="author" value={book.author} onChange={handleChange} required />
      <TextField label="Genre" name="genre" value={book.genre} onChange={handleChange} required />
      <TextField label="Price" name="price" value={book.price} onChange={handleChange} type="number" required />
      <TextField label="Stock" name="stock" value={book.stock} onChange={handleChange} type="number" />
      <TextField label="Published Year" name="publishedYear" value={book.publishedYear} onChange={handleChange} type="number" />
      <Button type="submit" variant="contained" sx={{ alignSelf: 'center' }}>Add Book</Button>
    </Box>
  );
}
