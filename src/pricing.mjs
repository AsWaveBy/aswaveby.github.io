// Prices, allowances and checkout links for the whole site. Change them here only.

// Paste the checkout URLs from the payment provider. While they are empty the
// pricing page shows “Notify me” buttons and says that checkout isn't open.
export const checkout = { pro: '', pack: '' };

// Name of the merchant of record shown to buyers, such as 'Paddle'. Empty: described without a name.
export const merchant = '';

// Model behind every Swash review, free and paid. Every page that names the model reads it here.
// Keep it the same as the models set for the Swash service.
export const reviewModel = 'GPT-6.2-Sol';

export const free = { price: '$0', reviewsPerDay: 1, words: 500 };
export const pro = { price: '$6.99', reviews: 40, words: '3,000', single: '1,500' };
export const pack = { price: '$9.90', reviews: 30, months: 12 };
export const refundDays = 14;

export const onSale = Boolean(checkout.pro && checkout.pack);
