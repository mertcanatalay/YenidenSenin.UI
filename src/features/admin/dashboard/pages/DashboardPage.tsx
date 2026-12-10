import { useEffect, useState } from 'react';
import { createHubConnection } from '../../../../api/signalrClient';
import { toast } from "react-toastify";
import React from 'react';
import {
    Avatar,
    Box,
    Button,
    Chip,
    Divider,
    Grid,
    LinearProgress,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
//import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { useNavigate } from 'react-router';

const kpiCards = [
    {
        title: 'Toplam Ciro (Bu Ay)',
        value: '184.650 ₺',
        trend: '+14.2%',
        isPositive: true,
        subtitle: 'Geçen aya göre',
        icon: <AttachMoneyIcon />,
        color: 'primary.main',
    },
    {
        title: 'Toplam Sipariş',
        value: '412',
        trend: '+8.6%',
        isPositive: true,
        subtitle: '38 sipariş kargoda',
        icon: <ShoppingBagOutlinedIcon />,
        color: 'secondary.main',
    },
    {
        title: 'Aktif Ürün',
        value: '128',
        trend: '4 kritik stok',
        isPositive: false,
        subtitle: '12 kategori yayında',
        icon: <Inventory2OutlinedIcon />,
        color: 'info.main',
    },
    {
        title: 'Yeni Müşteri',
        value: '96',
        trend: '+5.1%',
        isPositive: true,
        subtitle: 'Son 30 gün',
        //icon: <PeopleOutlineIcon />,
        color: 'success.main',
    },
];

const monthlySales = [
    { day: 'Pzt', amount: 18500, percent: 55 },
    { day: 'Sal', amount: 24200, percent: 72 },
    { day: 'Çar', amount: 15800, percent: 47 },
    { day: 'Per', amount: 29400, percent: 88 },
    { day: 'Cum', amount: 33600, percent: 100 },
    { day: 'Cmt', amount: 27900, percent: 83 },
    { day: 'Paz', amount: 21100, percent: 63 },
];

const categoryPerformance = [
    { name: 'Elektronik', share: 44, revenue: '81.240 ₺', color: 'primary' },
    { name: 'Ev & Yaşam', share: 28, revenue: '51.700 ₺', color: 'secondary' },
    { name: 'Mutfak', share: 17, revenue: '31.390 ₺', color: 'info' },
    { name: 'Moda', share: 11, revenue: '20.320 ₺', color: 'success' },
];

const recentOrders = [
    {
        id: '#AA-1084',
        customer: 'Ahmet Yılmaz',
        product: 'Kablosuz Kulaklık Pro',
        total: '2.499 ₺',
        status: 'Hazırlanıyor',
        statusColor: 'warning',
    },
    {
        id: '#AA-1083',
        customer: 'Zeynep Kaya',
        product: 'Ergonomik Ofis Sandalyesi',
        total: '6.850 ₺',
        status: 'Kargoda',
        statusColor: 'info',
    },
    {
        id: '#AA-1082',
        customer: 'Mehmet Demir',
        product: 'Paslanmaz Termos 1L',
        total: '890 ₺',
        status: 'Teslim Edildi',
        statusColor: 'success',
    },
    {
        id: '#AA-1081',
        customer: 'Elif Şahin',
        product: 'Akıllı Masa Lambası',
        total: '1.350 ₺',
        status: 'İptal',
        statusColor: 'error',
    },
];

const lowStockProducts = [
    { id: 1, name: 'Paslanmaz Termos 1L', category: 'Mutfak', stock: 0 },
    { id: 2, name: 'Mekanik Klavye RGB', category: 'Elektronik', stock: 3 },
    { id: 3, name: 'Bambu Kesme Tahtası', category: 'Mutfak', stock: 4 },
];

export default function DashboardPage() {
    const navigate = useNavigate();

    const [connection, setConnection] = useState(null);
    useEffect(() => {
        const hubConnection = createHubConnection('/products-hub');
        setConnection(hubConnection);

        const productAddedEvent = 'receiveProductAddedMessage';
        const productUpdatedEvent = 'receiveProductUpdatedMessage'; // Backend sabitinizle birebir aynı olmalı

        const handleProductAdded = (newProduct) => {
            // setProducts((prev) => [newProduct, ...prev]);
            const label = newProduct?.name ? `"${newProduct.name}" eklendi` : 'Yeni ürün eklendi';
            toast.success(label);
        };

        const handleProductUpdated = (updatedProduct) => {
            // setProducts((prev) =>
            //     prev.map((item) => (item.id === updatedProduct.id ? updatedProduct : item))
            // );
            const label = updatedProduct?.name
                ? `"${updatedProduct.name}" güncellendi`
                : 'Ürün güncellendi';
            toast.info(label);
        };

        hubConnection.on(productAddedEvent, handleProductAdded);
        hubConnection.on(productUpdatedEvent, handleProductUpdated);

        let isMounted = true;

        hubConnection
            .start()
            .then(() => {
                if (!isMounted) hubConnection.stop();
            })
            .catch((err) => console.error('SignalR bağlantı hatası:', err));

        return () => {
            isMounted = false;
            hubConnection.off(productAddedEvent, handleProductAdded);
            hubConnection.off(productUpdatedEvent, handleProductUpdated);
            hubConnection.stop();
        };
    }, []);

    return (
        <Box>
            <Stack spacing={2}>
                {/* Üst Başlık ve Hızlı Aksiyonlar */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        justifyContent: 'space-between',
                        gap: 2,
                        width: '100%',
                        mb: 3,
                    }}
                >
                    <Box sx={{ minWidth: 0 }}>
                        <Typography variant="h5" fontWeight={700}>
                            Genel Bakış
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            AldınAldın mağaza performansı, sipariş akışı ve stok durumu
                        </Typography>
                    </Box>

                    <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{
                            ml: { xs: 0, sm: 'auto' },
                            flexShrink: 0,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        <Button
                            variant="outlined"
                            color="inherit"
                            onClick={() => navigate('/panel/orders')}
                        >
                            Siparişler
                        </Button>
                        <Button
                            variant="contained"
                            color="secondary"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => navigate('/panel/products')}
                        >
                            Ürün Yönetimi
                        </Button>
                    </Stack>
                </Box>

                {/* KPI Kartları */}
                <Grid container spacing={2.5} mb={3}>
                    {kpiCards.map((item) => (
                        <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                            <Paper
                                elevation={0}
                                sx={{
                                    p: 2.5,
                                    borderRadius: 3,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    height: '100%',
                                }}
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    mb={2}
                                    sx={{ width: '100%' }}
                                >
                                    <Typography variant="body2" color="text.secondary" fontWeight={500}>
                                        {item.title}
                                    </Typography>
                                    <Avatar
                                        sx={{
                                            bgcolor: item.color,
                                            width: 38,
                                            height: 38,
                                            flexShrink: 0,
                                            ml: 'auto',
                                        }}
                                    >
                                        {item.icon}
                                    </Avatar>
                                </Stack>

                                <Typography variant="h5" fontWeight={700} mb={1}>
                                    {item.value}
                                </Typography>

                                <Stack direction="row" alignItems="center" spacing={1}>
                                    <Chip
                                        size="small"
                                        icon={
                                            item.isPositive ? (
                                                <TrendingUpIcon fontSize="small" />
                                            ) : (
                                                <TrendingDownIcon fontSize="small" />
                                            )
                                        }
                                        label={item.trend}
                                        color={item.isPositive ? 'success' : 'warning'}
                                        variant="outlined"
                                    />
                                    <Typography variant="caption" color="text.secondary">
                                        {item.subtitle}
                                    </Typography>
                                </Stack>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>

                {/* Orta Alan: Haftalık Satış Grafiği + Kategori Dağılımı */}
                <Grid container spacing={2.5} mb={3}>
                    <Grid size={{ xs: 12, lg: 7 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: 'divider',
                                height: '100%',
                            }}
                        >
                            <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                                mb={3}
                            >
                                <Box>
                                    <Typography variant="subtitle1" fontWeight={700}>
                                        Haftalık Satış Performansı
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        Son 7 günlük günlük ciro dağılımı
                                    </Typography>
                                </Box>
                                <Typography variant="subtitle1" fontWeight={700} color="secondary.main">
                                    170.500 ₺
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                alignItems="flex-end"
                                justifyContent="space-between"
                                spacing={1.5}
                                sx={{ height: 190, pt: 2 }}
                            >
                                {monthlySales.map((bar) => (
                                    <Stack
                                        key={bar.day}
                                        alignItems="center"
                                        spacing={1}
                                        sx={{ flex: 1, height: '100%', justifyContent: 'flex-end' }}
                                    >
                                        <Typography variant="caption" color="text.secondary" fontWeight={600}>
                                            {(bar.amount / 1000).toFixed(1)}k
                                        </Typography>
                                        <Box
                                            sx={{
                                                width: '100%',
                                                maxWidth: 42,
                                                height: `${bar.percent}%`,
                                                bgcolor: bar.percent === 100 ? 'secondary.main' : 'primary.light',
                                                borderRadius: '8px 8px 4px 4px',
                                                transition: 'all 0.25s ease',
                                                '&:hover': {
                                                    opacity: 0.85,
                                                },
                                            }}
                                        />
                                        <Typography variant="caption" fontWeight={600}>
                                            {bar.day}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 12, lg: 5 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: 'divider',
                                height: '100%',
                            }}
                        >
                            <Typography variant="subtitle1" fontWeight={700} mb={0.5}>
                                Kategori Satış Payı
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Ciro bazlı kategori dağılımı
                            </Typography>

                            <Stack spacing={2.5} mt={3}>
                                {categoryPerformance.map((cat) => (
                                    <Box key={cat.name}>
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            justifyContent="space-between"
                                            mb={0.75}
                                        >
                                            <Typography variant="body2" fontWeight={600}>
                                                {cat.name}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {cat.revenue} (%{cat.share})
                                            </Typography>
                                        </Stack>
                                        <LinearProgress
                                            variant="determinate"
                                            value={cat.share}
                                            color={cat.color}
                                            sx={{ height: 8, borderRadius: 4 }}
                                        />
                                    </Box>
                                ))}
                            </Stack>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Alt Alan: Son Siparişler + Kritik Stok Uyarıları */}
                <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, lg: 8 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: 'divider',
                            }}
                        >
                            <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                                mb={2}
                            >
                                <Typography variant="subtitle1" fontWeight={700}>
                                    Son Siparişler
                                </Typography>
                                <Button
                                    size="small"
                                    endIcon={<ArrowForwardIcon />}
                                    onClick={() => navigate('/panel/orders')}
                                >
                                    Tümünü Gör
                                </Button>
                            </Stack>

                            <TableContainer>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Sipariş No</TableCell>
                                            <TableCell>Müşteri</TableCell>
                                            <TableCell>Ürün</TableCell>
                                            <TableCell>Tutar</TableCell>
                                            <TableCell align="right">Durum</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {recentOrders.map((order) => (
                                            <TableRow key={order.id} hover>
                                                <TableCell sx={{ fontWeight: 600 }}>{order.id}</TableCell>
                                                <TableCell>{order.customer}</TableCell>
                                                <TableCell>{order.product}</TableCell>
                                                <TableCell sx={{ fontWeight: 600 }}>{order.total}</TableCell>
                                                <TableCell align="right">
                                                    <Chip
                                                        label={order.status}
                                                        size="small"
                                                        color={order.statusColor}
                                                        variant="outlined"
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Paper>
                    </Grid>

                    <Grid size={{ xs: 12, lg: 4 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                border: '1px solid',
                                borderColor: 'divider',
                                height: '100%',
                            }}
                        >
                            <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                                <WarningAmberRoundedIcon color="warning" />
                                <Typography variant="subtitle1" fontWeight={700}>
                                    Kritik Stok Uyarıları
                                </Typography>
                            </Stack>

                            <Stack divider={<Divider flexItem />} spacing={1.5}>
                                {lowStockProducts.map((item) => (
                                    <Stack
                                        key={item.id}
                                        direction="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        py={0.5}
                                    >
                                        <Box>
                                            <Typography variant="body2" fontWeight={600}>
                                                {item.name}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {item.category}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            size="small"
                                            label={item.stock === 0 ? 'Tükendi' : `${item.stock} adet`}
                                            color={item.stock === 0 ? 'error' : 'warning'}
                                        />
                                    </Stack>
                                ))}
                            </Stack>

                            <Button
                                fullWidth
                                variant="outlined"
                                color="secondary"
                                sx={{ mt: 2.5 }}
                                onClick={() => navigate('/panel/products')}
                            >
                                Stokları Güncelle
                            </Button>
                        </Paper>
                    </Grid>
                </Grid>
            </Stack>
        </Box>
    );
}