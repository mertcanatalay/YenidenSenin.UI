// src/pages/panel/ProductsPage.jsx
import React, { useMemo, useState } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
} from 'material-react-table';
import {
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const initialProducts = [
  {
    id: 1,
    name: 'Kablosuz Kulaklık Pro',
    category: 'Elektronik',
    price: 2499,
    stock: 34,
    status: 'Aktif',
  },
  {
    id: 2,
    name: 'Ergonomik Ofis Sandalyesi',
    category: 'Ev & Yaşam',
    price: 6850,
    stock: 12,
    status: 'Aktif',
  },
  {
    id: 3,
    name: 'Paslanmaz Termos 1L',
    category: 'Mutfak',
    price: 890,
    stock: 0,
    status: 'Tükendi',
  },
];

const emptyForm = {
  name: '',
  category: 'Elektronik',
  price: '',
  stock: '',
  status: 'Aktif',
};

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  const handleOpenDrawer = () => {
    setFormData(emptyForm);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateProduct = (e) => {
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

    setProducts((prev) => [newProduct, ...prev]);
    setDrawerOpen(false);
    setFormData(emptyForm);
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Ürün Adı',
      },
      {
        accessorKey: 'category',
        header: 'Kategori',
      },
      {
        accessorKey: 'price',
        header: 'Fiyat',
        Cell: ({ cell }) =>
          `${Number(cell.getValue()).toLocaleString('tr-TR')} ₺`,
      },
      {
        accessorKey: 'stock',
        header: 'Stok',
      },
      {
        accessorKey: 'status',
        header: 'Durum',
        Cell: ({ cell }) => {
          const val = cell.getValue();
          return (
            <Chip
              label={val}
              size="small"
              color={val === 'Aktif' ? 'success' : 'default'}
              variant={val === 'Aktif' ? 'filled' : 'outlined'}
            />
          );
        },
      },
    ],
    []
  );

  const table = useMaterialReactTable({
    columns,
    data: products,
    enableDensityToggle: false,
    renderTopToolbarCustomActions: () => (
      <Button
        variant="contained"
        color="secondary"
        startIcon={<AddIcon />}
        onClick={handleOpenDrawer}
      >
        Ekle
      </Button>
    ),
    muiTablePaperProps: {
      elevation: 0,
      sx: {
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
      },
    },
  });

  return (
    <Box>
      <MaterialReactTable table={table} />

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={handleCloseDrawer}
        PaperProps={{
          sx: { width: { xs: '100%', sm: 400 }, p: 3 },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mb={2}
        >
          <Typography variant="h6" fontWeight={700}>
            Yeni Ürün Ekle
          </Typography>
          <IconButton onClick={handleCloseDrawer} aria-label="Kapat">
            <CloseIcon />
          </IconButton>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        <Box component="form" onSubmit={handleCreateProduct} noValidate>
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
              <Button variant="outlined" color="inherit" onClick={handleCloseDrawer}>
                İptal
              </Button>
              <Button type="submit" variant="contained" color="secondary">
                Kaydet
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Drawer>
    </Box>
  );
}