import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AuthLayout from '../../../app/layouts/AuthLayout/AuthLayout';
import PasswordField from '../components/PasswordField';
import type { RegisterFormValues } from '../types';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RegisterFormValues>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
    marketingConsent: false,
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || !formData.password) {
      setError('Lütfen zorunlu alanları doldurun.');
      return;
    }

    if (!emailPattern.test(formData.email.trim())) {
      setError('Geçerli bir e-posta adresi girin.');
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

    setSubmitting(true);
    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 500);
      });
      navigate('/login');
    } catch {
      setError('Kayıt sırasında bir hata oluştu.');
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="AldınAldın'a katıl"
      subtitle="Ücretsiz hesabını oluştur, ilk siparişine özel indirimleri hemen kullan."
    >
      <Box component="form" onSubmit={handleSubmit} noValidate>
        {error ? (
          <Alert severity="error" sx={{ mb: 2.5 }}>
            {error}
          </Alert>
        ) : null}

        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              fullWidth
              label="Ad"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              autoComplete="given-name"
              required
            />
            <TextField
              fullWidth
              label="Soyad"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              autoComplete="family-name"
              required
            />
          </Stack>

          <TextField
            fullWidth
            label="E-posta adresi"
            name="email"
            type="email"
            placeholder="ornek@aldinaldin.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <TextField
            fullWidth
            label="Telefon numarası"
            name="phone"
            type="tel"
            placeholder="05XX XXX XX XX"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            helperText="İsteğe bağlı"
          />

          <PasswordField
            label="Şifre"
            name="password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="new-password"
            helperText="En az 6 karakter olmalıdır."
          />

          <PasswordField
            label="Şifre tekrar"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            autoComplete="new-password"
          />

          <Stack spacing={0.5}>
            <FormControlLabel
              sx={{ alignItems: 'flex-start', mx: 0 }}
              control={
                <Checkbox
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  color="secondary"
                  sx={{ pt: 0.25 }}
                />
              }
              label={
                <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  <Link component={RouterLink} to="/sozlesme" color="primary" underline="always">
                    Üyelik Sözleşmesi
                  </Link>
                  'ni ve{' '}
                  <Link component={RouterLink} to="/kvkk" color="primary" underline="always">
                    KVKK Aydınlatma Metni
                  </Link>
                  'ni okudum, onaylıyorum.
                </Typography>
              }
            />

            <FormControlLabel
              sx={{ alignItems: 'flex-start', mx: 0 }}
              control={
                <Checkbox
                  name="marketingConsent"
                  checked={formData.marketingConsent}
                  onChange={handleChange}
                  color="secondary"
                  sx={{ pt: 0.25 }}
                />
              }
              label={
                <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  Kampanya, kupon ve indirimlerden e-posta veya SMS ile haberdar olmak istiyorum.
                </Typography>
              }
            />
          </Stack>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="secondary"
            size="large"
            loading={submitting}
            sx={{ py: 1.4, fontSize: '1rem', borderRadius: 2 }}
          >
            Üye ol
          </Button>
        </Stack>

        <Typography variant="body2" align="center" sx={{ mt: 3 }} color="text.secondary">
          Zaten hesabınız var mı?{' '}
          <Link component={RouterLink} to="/login" underline="hover" color="secondary.main" sx={{ fontWeight: 700 }}>
            Giriş yap
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}
