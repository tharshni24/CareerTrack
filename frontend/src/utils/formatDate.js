export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    : 'Not set';

export const toInputDate = (value) => (value ? value.slice(0, 10) : '');

export const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
