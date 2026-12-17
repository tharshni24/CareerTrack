const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isWebUrl(value) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function validateApplication(values) {
  const errors = {};
  if (!values.companyName.trim()) errors.companyName = 'Company name is required';
  if (!values.jobRole.trim()) errors.jobRole = 'Job role is required';
  if (!values.applicationDate) errors.applicationDate = 'Application date is required';
  if (values.recruiterEmail.trim() && !EMAIL.test(values.recruiterEmail.trim()))
    errors.recruiterEmail = 'Enter a valid email address';
  if (values.jobLink.trim() && !isWebUrl(values.jobLink.trim()))
    errors.jobLink = 'Enter a valid URL starting with http:// or https://';
  return errors;
}
