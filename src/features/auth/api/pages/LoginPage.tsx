// src/pages/LoginPage.jsx
// @ts-nocheck
import React, { useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
  Alert,
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import GoogleIcon from '@mui/icons-material/Google';
import AppleIcon from '@mui/icons-material/Apple';
import AuthLayout from '../../../../app/layouts/AuthLayout/AuthLayout';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  // Kullanıcı korumalı bir sayfadan (örn. /sepet veya /odeme) geldiyse giriş sonrası oraya dönsün
  const from = location.state?.from?.pathname || '/';

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Lütfen e-posta adresinizi ve şifrenizi eksiksiz girin.');
      return;
    }

    try {
      // Örn: const res = await axios.post('/api/auth/login', formData);
      // localStorage.setItem('token', res.data.token);
      navigate(from, { replace: true });
    } catch (err) {
      setError('E-posta veya şifre hatalı.');
      console.log(err)
    }
  };

  return (
    <AuthLayout
      title="Tekrar Hoş Geldiniz"
      subtitle="Siparişlerinizi takip etmek ve fırsatları yakalamak için giriş yapın."
    >
      <Box component="form" onSubmit={handleSubmit} noValidate>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Stack spacing={2.5}>
          <TextField
            fullWidth
            label="E-posta Adresi"
            name="email"
            type="email"
            placeholder="ornek@aldinaldin.com"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <TextField
            fullWidth
            label="Şifre"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                    aria-label="Şifreyi göster veya gizle"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <FormControlLabel
              control={
                <Checkbox
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  color="secondary"
                />
              }
              label={<Typography variant="body2">Beni Hatırla</Typography>}
            />
            <Link
              component={RouterLink}
              to="/forgot-password"
              underline="hover"
              variant="body2"
              color="secondary.main"
              fontWeight={600}
            >
              Şifremi Unuttum
            </Link>
          </Stack>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="secondary"
            size="large"
            sx={{ py: 1.5, fontSize: '1rem' }}
          >
            Giriş Yap
          </Button>
        </Stack>

        <Divider sx={{ my: 3 }}>
          <Typography variant="caption" color="text.secondary">
            VEYA ŞUNUNLA DEVAM ET
          </Typography>
        </Divider>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={{ borderColor: 'divider', color: 'text.primary' }}
          >
            Google ile Giriş
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<AppleIcon />}
            sx={{ borderColor: 'divider', color: 'text.primary' }}
          >
            Apple ile Giriş
          </Button>
        </Stack>

        <Typography variant="body2" align="center" sx={{ mt: 4 }} color="text.secondary">
          Henüz AldınAldın hesabınız yok mu?{' '}
          <Link
            component={RouterLink}
            to="/register"
            underline="hover"
            fontWeight={700}
            color="secondary.main"
          >
            Hemen Üye Ol
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}