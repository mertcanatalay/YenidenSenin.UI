import React, { useEffect, useState } from 'react';
import {
    Box,
    Button,
    Divider,
    Drawer,
    IconButton,
    MenuItem,
    Stack,
    TextField,
    Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const emptyForm = {
    name: '',
    category: 'Elektronik',
    price: '',
    stock: '',
    status: 'Aktif',
};

export function ProductFormDrawer({ open, onClose, onSave }) {
    const [formData, setFormData] = useState(emptyForm);

    useEffect(() => {
        if (open) {
            setFormData(emptyForm);
        }
    }, [open]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim()) return;

        const numericStock = Number(formData.stock) || 0;
        const newProduct = {
            id: Date.now(),
            name: formData.name.trim(),
            category: formData.category,
            price: Number(formData.price) || 0,
            stock: numericStock,
            status: numericStock === 0 ? 'Tükendi' : formData.status,
        };

        onSave(newProduct);
        onClose();
    };

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            slotProps={{
                paper: {
                    sx: {
                        width: { xs: '100%', sm: 550, md: 650 },
                        maxWidth: '100vw',
                        flexShrink: 0,
                        p: 3,
                    },
                },
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ width: '100%' }}
                mb={2}
            >
                <Typography variant="h6" fontWeight={700}>
                    Yeni Ürün Ekle
                </Typography>

                <IconButton
                    onClick={onClose}
                    aria-label="Kapat"
                    sx={{ ml: 'auto' }}
                >
                    <CloseIcon />
                </IconButton>
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Box component="form" onSubmit={handleSubmit} noValidate>
                <Stack spacing={2.5}>
                    <TextField
                        label="Ürün Adı"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        fullWidth
                    />

                    <TextField
                        select
                        label="Kategori"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        fullWidth
                    >
                        <MenuItem value="Elektronik">Elektronik</MenuItem>
                        <MenuItem value="Ev & Yaşam">Ev & Yaşam</MenuItem>
                        <MenuItem value="Mutfak">Mutfak</MenuItem>
                        <MenuItem value="Moda">Moda</MenuItem>
                    </TextField>

                    <TextField
                        label="Fiyat (₺)"
                        name="price"
                        type="number"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        fullWidth
                    />

                    <TextField
                        label="Stok Adedi"
                        name="stock"
                        type="number"
                        value={formData.stock}
                        onChange={handleChange}
                        required
                        fullWidth
                    />

                    <TextField
                        select
                        label="Durum"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        fullWidth
                    >
                        <MenuItem value="Aktif">Aktif</MenuItem>
                        <MenuItem value="Pasif">Pasif</MenuItem>
                        <MenuItem value="Tükendi">Tükendi</MenuItem>
                    </TextField>

                    <Stack direction="row" spacing={1.5} justifyContent="flex-end" pt={1}>
                        <Button variant="outlined" color="inherit" onClick={onClose}>
                            İptal
                        </Button>
                        <Button type="submit" variant="contained" color="secondary">
                            Kaydet
                        </Button>
                    </Stack>
                </Stack>
            </Box>
        </Drawer>
    );
}