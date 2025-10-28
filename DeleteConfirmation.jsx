import React from "react";
import { Modal, Box, Typography, Button } from "@mui/material";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 300,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  alignItems: 'center'
};

export default function DeleteConfirmation({ open, handleClose, onConfirm, bookTitle }) {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6">Delete Book</Typography>
        <Typography>Are you sure you want to delete <strong>{bookTitle}</strong>?</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" onClick={handleClose}>Cancel</Button>
          <Button variant="contained" color="error" onClick={onConfirm}>Delete</Button>
        </Box>
      </Box>
    </Modal>
  );
}
