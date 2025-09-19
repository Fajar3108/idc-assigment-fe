"use client";

import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import User from "@/types/user";

interface Props {
    open: boolean;
    form: User;
    isSaving: boolean;
    onClose: () => void;
    onChange: (form: User) => void;
    onSubmit: () => void;
}

export default function UserModal({
    open,
    form,
    isSaving,
    onClose,
    onChange,
    onSubmit,
}: Props) {
    return (
        <Modal open={open} onClose={onClose}>
            <Box className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] bg-white dark:bg-gray-800 border-2 border-black dark:border-gray-700 shadow-2xl p-4 rounded">
                <Typography variant="h6" component="h2" gutterBottom>
                    Create New User
                </Typography>

                <TextField
                    label="Name"
                    fullWidth
                    margin="normal"
                    value={form.name}
                    onChange={(e) => onChange({ ...form, name: e.target.value })}
                />

                <TextField
                    label="Email"
                    fullWidth
                    margin="normal"
                    value={form.email}
                    onChange={(e) => onChange({ ...form, email: e.target.value })}
                />

                <TextField
                    label="Company Name"
                    fullWidth
                    margin="normal"
                    value={form.company.name}
                    onChange={(e) => onChange({ ...form, company: { name: e.target.value } })}
                />

                <Box className="flex justify-end gap-2 mt-4">
                    <Button onClick={onClose}>Cancel</Button>
                    <Button variant="contained" onClick={onSubmit} disabled={isSaving}>
                        {isSaving ? "Saving..." : "Save"}
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
}
