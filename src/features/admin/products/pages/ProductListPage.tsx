import React, { useEffect, useMemo, useState } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
} from 'material-react-table';
import { Box, Button, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { ProductFormDrawer } from './ProductFormDrawer';
import { productService } from '../services/productService';
import { MRT_Localization_TR } from 'material-react-table/locales/tr';

export default function ProductListPage() {
  const [products, setProducts] = useState([] as any);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleOpenDrawer = () => setDrawerOpen(true);
  const handleCloseDrawer = () => setDrawerOpen(false);

  // const handleCreateProduct = (newProduct) => {
  //   setProducts((prev) => [newProduct, ...prev]);
  // };
  const handleCreateProduct = async (newProduct) => {
  try {
    const created = await productService.create(newProduct);
    setProducts((prev) => [created, ...prev]);
    handleCloseDrawer();
  } catch (err) {
    console.log(err.message);
  }
};

  const handleListProduct = async () => {
    try {
      const productList = await productService.getAll(null);
      //setProducts((prev) => [created, ...prev]);
      //handleCloseDrawer();
      setProducts(productList?.products)
      console.log(productList)
    } catch (err) {
      console.log(err.message);
    }
  };
  useEffect(() => {
    handleListProduct();
  }, [])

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
      { accessorKey: 'createdDate', header: 'Oluşturma Tarihi' },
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
    localization: MRT_Localization_TR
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