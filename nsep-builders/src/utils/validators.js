export function validateEnquiry(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  const digits = values.phone.replace(/[\s\-+()]/g, '');
  if (!digits) errors.phone = 'Please enter your phone number.';
  else if (!/^(91)?[6-9]\d{9}$/.test(digits)) errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Enter a valid email address.';
  if (!values.service) errors.service = 'Please choose a service.';
  if (!values.location.trim()) errors.location = 'Please enter the project location.';
  return errors;
}
