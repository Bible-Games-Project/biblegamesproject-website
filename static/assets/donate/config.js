/*
 * Donation settings for the Bible Games Project supporter page.
 *
 * Everything here is PUBLIC by design: a PayPal Client ID and plan IDs are meant to be
 * visible in the browser. NEVER put the PayPal *Secret* (or any other secret key) in
 * this file or anywhere else in the page.
 *
 * - paypalClientId: PayPal Developer Dashboard -> Apps & Credentials -> your app -> Client ID.
 *   Use the Sandbox Client ID to test with fake money, the Live one to accept real payments.
 *   While it is empty, one-time donations fall back to the PayPal campaign link below and
 *   monthly support shows as "coming soon".
 * - monthlyTiers[].popular: shows a subtle "Most popular" badge on that tier.
 * - monthlyTiers[].planId: the "P-..." ID of a monthly subscription plan created in the same
 *   PayPal account (and the same Sandbox/Live mode) as the Client ID. A tier without a plan
 *   ID is shown as "coming soon".
 */
window.BGP_DONATE_CONFIG = {
  paypalClientId: 'BAANgq3s2dL2NCHHSf7Uq9JBdfpM3Royln4_DaI9fXrYym7WDPOiJIt3vEl9n48AqRIp8ZymBfUOZzWADI', // Live, app "Bible Games Project web" (biblegamesproject@gmail.com)
  currency: 'EUR',

  oneTimeAmounts: [5, 10, 25, 50],
  defaultOneTimeAmount: 10,
  minAmount: 1,
  maxAmount: 10000,

  monthlyTiers: [
    { amount: 3, shortName: 'Friend', name: 'Friend of Bible Games Project', planId: 'P-3H208932KN112482BNML3O7Y' },
    { amount: 5, shortName: 'Supporter', name: 'Supporter of Bible Games Project', planId: 'P-1UW53220XH923525TNML3QUY' },
    { amount: 10, shortName: 'Patron', name: 'Patron of Bible Games Project', planId: 'P-9H216172RH6796105NML3SAI', popular: true },
    { amount: 25, shortName: 'Benefactor', name: 'Benefactor of Bible Games Project', planId: 'P-35647527WL2229432NML3SWQ' },
    { amount: 50, shortName: 'Pillar', name: 'Pillar of Bible Games Project', planId: 'P-45S46616TK384202WNML3TGQ' },
    { amount: 100, shortName: 'Co-Creator', name: 'Co-Creator of Bible Games Project', planId: 'P-96D63787P8581445RNML3TWA' },
  ],
  defaultMonthlyTier: 2,

  // Existing PayPal donation campaign, used only while paypalClientId is empty.
  fallbackDonateUrl: 'https://www.paypal.com/donate?campaign_id=5MYZAE9BRQXQ2',

  brandName: 'Bible Games Project',
};
