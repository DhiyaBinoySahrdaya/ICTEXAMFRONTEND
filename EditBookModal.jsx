import React, { useState, useEffect } from "react";
import { Modal, Box, TextField, Button, Typography } from "@mui/material";
import API from "../api";
import { toast } from "react-toastify";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  gap: 2
};

export default function EditBookModal({ open, handleClose, book, onBookUpdated }) {
  const [updatedBook, setUpdatedBook] = useState({ ...book });

  useEffect(() => {
    setUpdatedBook({ ...book });
  }, [book]);

  const handleChange = (e) => {
    setUpdatedBook({ ...updatedBook, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await API.put(`/${book._id}`, {
        ...updatedBook,
        price: Number(updatedBook.price),
        stock: Number(updatedBook.stock),
        publishedYear: Number(updatedBook.publishedYear),
      });
      toast.success("Book updated successfully!");
      onBookUpdated();
      handleClose();
    } catch (error) {
      toast.error("Failed to update book");
      console.error(error);
    }
  };

  if (!book) return null;

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6">Edit Book</Typography>
        <TextField label="Title" name="title" value={updatedBook.title || ''} onChange={handleChange} />
        <TextField label="Author" name="author" value={updatedBook.author || ''} onChange={handleChange} />
        <TextField label="Genre" name="genre" value={updatedBook.genre || ''} onChange={handleChange} />
        <TextField label="Price" name="price" value={updatedBook.price || ''} type="number" onChange={handleChange} />
        <TextField label="Stock" name="stock" value={updatedBook.stock || ''} type="number" onChange={handleChange} />
        <TextField label="Published Year" name="publishedYear" value={updatedBook.publishedYear || ''} type="number" onChange={handleChange} />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button variant="outlined" onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>Update</Button>
        </Box>
      </Box>
    </Modal>
  );
}
