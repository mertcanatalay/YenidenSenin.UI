// src/pages/store/StoreProductsPage.jsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { useNavigate } from 'react-router';
import axiosClient from '../../../../api/axiosClient';

const fallbackProducts = [
  {
    id: 1,
    name: 'Kablosuz Kulaklık Pro',
    category: 'Elektronik',
    price: 2499,
    stock: 18,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Ergonomik Ofis Sandalyesi',
    category: 'Ev & Yaşam',
    price: 6850,
    stock: 7,
    imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Paslanmaz Termos 1L',
    category: 'Mutfak',
    price: 890,
    stock: 0,
    imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Akıllı Masa Lambası',
    category: 'Elektronik',
    price: 1350,
    stock: 12,
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Mekanik Klavye RGB',
    category: 'Elektronik',
    price: 2150,
    stock: 3,
    imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Bambu Kesme Tahtası',
    category: 'Mutfak',
    price: 540,
    stock: 25,
    imageUrl: 'https://images.unsplash.com/photo-1594226801341-41427b4e5c22?auto=format&fit=crop&w=800&q=80',
  },
];

const PAGE_SIZE = 6;

const formatPrice = (value) =>
  new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(value ?? 0);

export default function StoreProductsPage({ onAddToCart }) {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [sortBy, setSortBy] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axiosClient.get('/products');
        const list = Array.isArray(res) ? res : res?.items || res?.data || [];
        if (!active) return;
        setProducts(list.length > 0 ? list : fallbackProducts);
      } catch (err) {
        if (!active) return;
        setError(err?.message || 'Ürünler yüklenirken bir sorun oluştu; örnek katalog gösteriliyor.');
        setProducts(fallbackProducts);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(
      products.map((item) => item.category).filter(Boolean)
    );
    return ['Tümü', ...Array.from(unique)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const list = products.filter((item) => {
      const matchesSearch =
        !normalizedSearch ||
        item.name?.toLowerCase().includes(normalizedSearch) ||
        item.category?.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === 'Tümü' || item.category === selectedCategory;

      const matchesStock = !inStockOnly || (item.stock ?? 0) > 0;

      return matchesSearch && matchesCategory && matchesStock;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => (a.name || '').localeCompare(b.name || 'tr'));
    }
    return list;
  }, [products, searchTerm, selectedCategory, sortBy, inStockOnly]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Tümü');
    setSortBy('featured');
    setInStockOnly(false);
    setPage(1);
  };

  const handleAddClick = (product) => {
    if ((product.stock ?? 0) <= 0) return;
    if (typeof onAddToCart === 'function') {
      onAddToCart(product);
    } else {
      navigate(`/products/${product.id}`);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Sayfa Başlığı */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={1.5}
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Tüm Ürünler
          </Typography>
          <Typography variant="body2" color="text.secondary">
            AldınAldın kataloğundaki güncel ürünleri keşfedin ve sepetinize ekleyin
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" fontWeight={600}>
          {filteredProducts.length} ürün listeleniyor
        </Typography>
      </Stack>

      {/* Arama, Sıralama ve Stok Filtresi */}
      <Grid container spacing={2} alignItems="center" mb={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Ürün adı veya kategori ara..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="sort-select-label">Sıralama</InputLabel>
            <Select
              labelId="sort-select-label"
              label="Sıralama"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="featured">Öne Çıkanlar</MenuItem>
              <MenuItem value="price-asc">Fiyat: Düşükten Yükseğe</MenuItem>
              <MenuItem value="price-desc">Fiyat: Yüksekten Düşüğe</MenuItem>
              <MenuItem value="name-asc">İsme Göre (A–Z)</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Stack direction="row" spacing={1}>
            <Chip
              label="Sadece Stoktakiler"
              clickable
              color={inStockOnly ? 'secondary' : 'default'}
              variant={inStockOnly ? 'filled' : 'outlined'}
              onClick={() => {
                setInStockOnly((prev) => !prev);
                setPage(1);
              }}
              sx={{ flex: 1, height: 40 }}
            />
            <Button
              variant="outlined"
              color="inherit"
              onClick={handleResetFilters}
              startIcon={<RestartAltIcon />}
              sx={{ height: 40, flexShrink: 0 }}
            >
              Sıfırla
            </Button>
          </Stack>
        </Grid>
      </Grid>

      {/* Kategori Chip Şeridi */}
      <Stack
        direction="row"
        spacing={1}
        sx={{ overflowX: 'auto', pb: 1, mb: 3 }}
      >
        {categories.map((category) => (
          <Chip
            key={category}
            label={category}
            clickable
            color={selectedCategory === category ? 'primary' : 'default'}
            variant={selectedCategory === category ? 'filled' : 'outlined'}
            onClick={() => {
              setSelectedCategory(category);
              setPage(1);
            }}
          />
        ))}
      </Stack>

      {error && (
        <Alert severity="info" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Ürün Grid Alanı */}
      {loading ? (
        <Grid container spacing={2.5}>
          {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
            <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card variant="outlined" sx={{ borderRadius: 3 }}>
                <Skeleton variant="rectangular" height={190} />
                <CardContent>
                  <Skeleton width="40%" height={20} />
                  <Skeleton width="80%" height={28} sx={{ mt: 1 }} />
                  <Skeleton width="35%" height={26} sx={{ mt: 1 }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : paginatedProducts.length === 0 ? (
        <Alert
          severity="warning"
          action={
            <Button color="inherit" size="small" onClick={handleResetFilters}>
              Filtreleri Temizle
            </Button>
          }
        >
          Aradığınız kriterlere uygun ürün bulunamadı.
        </Alert>
      ) : (
        <>
          <Grid container spacing={2.5}>
            {paginatedProducts.map((product) => {
              const outOfStock = (product.stock ?? 0) <= 0;

              return (
                <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card
                    variant="outlined"
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 3,
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-3px)',
                        boxShadow: 3,
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="190"
                      image={
                        product.imageUrl ||
                        'https://via.placeholder.com/600x400?text=AldinAldin'
                      }
                      alt={product.name}
                      onClick={() => navigate(`/products/${product.id}`)}
                      sx={{ objectFit: 'cover', cursor: 'pointer' }}
                    />

                    <CardContent sx={{ flexGrow: 1 }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        mb={1}
                      >
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          fontWeight={600}
                        >
                          {product.category || 'Genel'}
                        </Typography>
                        <Chip
                          size="small"
                          label={outOfStock ? 'Stokta Yok' : 'Stokta'}
                          color={outOfStock ? 'error' : 'success'}
                          variant="outlined"
                        />
                      </Stack>

                      <Typography
                        variant="subtitle1"
                        fontWeight={700}
                        onClick={() => navigate(`/products/${product.id}`)}
                        sx={{ cursor: 'pointer', mb: 1 }}
                      >
                        {product.name}
                      </Typography>

                      <Typography variant="h6" fontWeight={700} color="primary.main">
                        {formatPrice(product.price)}
                      </Typography>
                    </CardContent>

                    <CardActions sx={{ px: 2, pb: 2, pt: 0, gap: 1 }}>
                      <Button
                        fullWidth
                        variant="outlined"
                        color="inherit"
                        onClick={() => navigate(`/products/${product.id}`)}
                      >
                        İncele
                      </Button>
                      <Button
                        fullWidth
                        variant="contained"
                        color="secondary"
                        disabled={outOfStock}
                        startIcon={<ShoppingCartOutlinedIcon />}
                        onClick={() => handleAddClick(product)}
                      >
                        {outOfStock ? 'Tükendi' : 'Sepete Ekle'}
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          {totalPages > 1 && (
            <Stack alignItems="center" mt={4}>
              <Pagination
                count={totalPages}
                page={safePage}
                onChange={(_, value) => {
                  setPage(value);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                color="primary"
              />
            </Stack>
          )}
        </>
      )}
    </Container>
  );
}