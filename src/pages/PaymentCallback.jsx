import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiFetch } from '../lib/api.js';

const MESSAGES = {
  fulfilled: 'Payment confirmed. Your order is on its way to processing.',
  already_fulfilled: 'Payment already confirmed. Your order is processing.',
  order_processing: 'Payment is being confirmed. Refresh in a moment.',
  order_not_found: 'We could not find an order for this payment reference.',
  order_cancelled: 'This order was cancelled.',
  order_not_pending: 'This order is no longer awaiting payment.',
  payment_not_successful: 'The payment was not successful.',
  stock_error: 'Payment succeeded but stock could not be reserved. Our team will contact you.',
};

export default function PaymentCallback() {
  const [params] = useSearchParams();
  const reference = params.get('reference') || params.get('trxref');
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    if (!reference) {
      setState({ loading: false, error: 'No payment reference in the URL.' });
      return;
    }
    apiFetch(`/api/payments/verify/${encodeURIComponent(reference)}`)
      .then((r) => setState({ loading: false, status: r.data.status, data: r.data }))
      .catch((e) => setState({ loading: false, error: e.message }));
  }, [reference]);

  return (
    <div className="container page narrow">
      <h1>Payment status</h1>
      {state.loading ? <p>Verifying your payment…</p> : null}
      {state.error ? <p className="error">{state.error}</p> : null}
      {state.status ? (
        <>
          <p className={state.status === 'fulfilled' || state.status === 'already_fulfilled' ? 'success' : 'muted'}>
            {MESSAGES[state.status] || `Status: ${state.status}`}
          </p>
          {state.data?.invoice_number ? <p>Invoice: <strong>{state.data.invoice_number}</strong></p> : null}
        </>
      ) : null}
      <p><Link to="/orders">View my orders</Link></p>
    </div>
  );
}
