// src/pages/RegisterPage.jsx
// @ts-nocheck
import React, { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router';
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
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
import AuthLayout from '../../../../app/layouts/AuthLayout/AuthLayout';

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    marketingConsent: false,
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

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      setError('Lütfen zorunlu alanları doldurun.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Şifreniz en az 6 karakter uzunluğunda olmalıdır.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Girdiğiniz şifreler birbiriyle eşleşmiyor.');
      return;
    }

    if (!formData.acceptTerms) {
      setError('Devam etmek için Üyelik Sözleşmesi ve KVKK metnini onaylamalısınız.');
      return;
    }

    try {
      // Örn: await axios.post('/api/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError('Kayıt sırasında bir hata oluştu.');
      console.log(err)
    }
  };

  return (
    <AuthLayout
      title="AldınAldın'a Katıl"
      subtitle="Ücretsiz hesabını oluştur, ilk siparişine özel indirimleri hemen kullan."
    >
      <Box component="form" onSubmit={handleSubmit} noValidate>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Stack spacing={2.2}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Ad"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Soyad"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </Grid>
          </Grid>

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
            label="Telefon Numarası (İsteğe Bağlı)"
            name="phone"
            type="tel"
            placeholder="05XX XXX XX XX"
            value={formData.phone}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Şifre"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            helperText="En az 6 karakter olmalıdır."
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword((prev) => !prev)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Şifre Tekrar"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <Box>
            <FormControlLabel
              control={
                <Checkbox
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  color="secondary"
                />
              }
              label={
                <Typography variant="caption" color="text.secondary">
                  <Link component={RouterLink} to="/sozlesme" color="primary" underline="always">
                    Üyelik Sözleşmesi
                  </Link>
                  'ni ve{' '}
                  <Link component={RouterLink} to="/kvkk" color="primary" underline="always">
                    KVKK Aydınlatma Metni
                  </Link>
                  'ni okudum, onaylıyorum. *
                </Typography>
              }
            />

            <FormControlLabel
              control={
                <Checkbox
                  name="marketingConsent"
                  checked={formData.marketingConsent}
                  onChange={handleChange}
                  color="secondary"
                />
              }
              label={
                <Typography variant="caption" color="text.secondary">
                  AldınAldın kampanya, kupon ve indirimlerinden e-posta/SMS ile haberdar olmak istiyorum.
                </Typography>
              }
            />
          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="secondary"
            size="large"
            sx={{ py: 1.5, fontSize: '1rem' }}
          >
            Üye Ol
          </Button>
        </Stack>

        <Typography variant="body2" align="center" sx={{ mt: 3 }} color="text.secondary">
          Zaten hesabınız var mı?{' '}
          <Link
            component={RouterLink}
            to="/login"
            underline="hover"
            fontWeight={700}
            color="secondary.main"
          >
            Giriş Yap
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}