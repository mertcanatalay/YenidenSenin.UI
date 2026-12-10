import React, { useMemo, useState } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
} from 'material-react-table';
import { Box, Button, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { ProductFormDrawer } from './ProductFormDrawer';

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

export default function ProductListPage() {
  const [products, setProducts] = useState(initialProducts);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleOpenDrawer = () => setDrawerOpen(true);
  const handleCloseDrawer = () => setDrawerOpen(false);

  const handleCreateProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const columns = useMemo(
    () => [
      { accessorKey: 'name', header: 'Ürün Adı' },
      { accessorKey: 'category', header: 'Kategori' },
      {
        accessorKey: 'price',
        header: 'Fiyat',
        Cell: ({ cell }) =>
          `${Number(cell.getValue()).toLocaleString('tr-TR')} ₺`,
      },
      { accessorKey: 'stock', header: 'Stok' },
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
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          mb: 2,
        }}
      >
        <Button
          variant="contained"
          color="secondary"
          startIcon={<AddIcon />}
          onClick={handleOpenDrawer}
        >
          Ekle
        </Button>
      </Box>

      <MaterialReactTable table={table} />

      <ProductFormDrawer
        open={drawerOpen}
        onClose={handleCloseDrawer}
        onSave={handleCreateProduct}
      />
    </Box>
  );
}