/* Patiruta · configuración de Supabase
   La publishable key es pública: está bien que vaya aquí. Nunca pongas la secret key. */
window.PATIRUTA_CONFIG = {
  SUPABASE_URL: 'https://nzkksfpflrfbfvqgtbxv.supabase.co',
  SUPABASE_KEY: 'sb_publishable_qzpUVO2GFdH73lbxFdJtzQ_ViCa8ueu',
  EMAIL_CODE: true,   // Supabase envía los códigos por correo (SMTP de Brevo)
  CODIGO_LARGO: 8,    // dígitos del código (Supabase → Auth → Email → Email OTP length)
  SITIO: 'https://patiruta.xyz/'   // dirección oficial (para los links de invitación)
};
