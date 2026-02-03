/* eslint-disable */
import axios from 'axios';

const stripe = Stripe('pk_test_51SrkvlGqncDbQdNeDbTBKrcICE1wN80DfhVvdAvuiEZSLzoKpd0aXWGoTE3wzZJwX66rsL6tng4uPSZlQBTxTuNd00h57C8wXl');

const bookTour = async (tourId) => {
  try {
    const response = await axios.get(`/api/v1/bookings/checkout-session/${tourId}`, {
      withCredentials: true
    });
    const result = response.data;
    if (result.status === 'success') {
      stripe.redirectToCheckout({ sessionId: result.session.id });
    }
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export { bookTour };