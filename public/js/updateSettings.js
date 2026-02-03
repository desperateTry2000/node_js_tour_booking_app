/* eslint-disable */
import { showAlert } from './alerts.js';

// type is either 'password' or 'data'
export const updateSettings = async (data, type) => {
  try {
    const url =
      type === 'password'
        ? '/api/v1/users/updateMyPassword'
        : '/api/v1/users/updateMe';

    const res = await fetch(url, {
      method: 'PATCH',
      body: data instanceof FormData ? data : JSON.stringify(data),
      headers: data instanceof FormData ? {} : { 'Content-Type': 'application/json' }
    });

    const result = await res.json();

    if (result.status === 'success') {
      showAlert('success', `${type.toUpperCase()} updated successfully!`);
      if (type === 'password') {
        window.setTimeout(() => {
          location.reload();
        }, 1500);
      }
    } else {
      showAlert('error', result.message);
    }
  } catch (err) {
    showAlert('error', 'Error updating settings! Try again.');
  }
};

