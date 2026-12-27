import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PendingVaultTransactionDraft, useBullion } from '../context/BullionContext';
import { TransactionLogItem } from '../types/bullion';
import { BullionStarLogo } from './BullionStarLogo';

interface TransactionOtpModalProps {
  draft: PendingVaultTransactionDraft | null;
  onClose: () => void;
  onSuccess?: (tx: TransactionLogItem) => void;
  onViewTransactions?: () => void;
}

export const TransactionOtpModal: React.FC<TransactionOtpModalProps> = ({
  draft,
  onClose,
  onSuccess,
  onViewTransactions,
}) => {
  const { client, formatMoney, sendTransactionOtp, verifyAndSubmitTransaction, t } = useBullion();

  const [otpCode, setOtpCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(60);
  const [error, setError] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [confirmedTx, setConfirmedTx] = useState<TransactionLogItem | null>(null);

  useEffect(() => {
    if (draft) {
      setOtpCode('');
      setError('');
      setInfoMsg(
        `A 6-digit one-time security passcode has been dispatched to ${client.email}. Enter it below to authorize and submit this request.`
      );
      setResendCooldown(60);
      setConfirmedTx(null);
    }
  }, [draft, client.email]);

  useEffect(() => {
    if (!draft || resendCooldown <= 0 || confirmedTx) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [draft, resendCooldown, confirmedTx]);

  if (!draft) return null;

  const handleResend = async () => {
    if (resendCooldown > 0 || resending) return;
    setError('');
    setInfoMsg('');
    setResending(true);
    const res = await sendTransactionOtp();
    setResending(false);
    if (!res.ok) {
      setError(res.error || 'Could not resend 6-digit passcode. Please wait a moment and try again.');
      return;
    }
    setResendCooldown(60);
    setInfoMsg(`A fresh 6-digit verification code has been sent to ${client.email}.`);
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMsg('');
    const cleaned = otpCode.replace(/\s+/g, '');
    if (cleaned.length !== 6) {
      setError('Please enter the 6-digit one-time passcode from your email.');
      return;
    }

    setSubmitting(true);
    const res = await verifyAndSubmitTransaction(cleaned, draft);
    setSubmitting(false);

    if (!res.ok || !res.transaction) {
      setError(res.error || 'Invalid or expired 6-digit security passcode.');
      return;
    }

    setConfirmedTx(res.transaction);
    if (onSuccess) {
      onSuccess(res.transaction);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/55 flex items-center justify-center p-3 sm:p-4 no-print">
      <div className="bg-white border border-[#E5E7EB] rounded-md w-[94vw] max-w-lg overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="bg-[#F7F7F7] border-b border-[#E5E7EB] px-5 sm:px-6 py-4 text-[#1F2937] flex items-start justify-between gap-3 sticky top-0 z-10">
          <div className="space-y-2 min-w-0">
            <BullionStarLogo variant="light" size="sm" />
            <div className="flex items-center gap-2 pt-0.5">
              <ShieldCheck className="w-4 h-4 text-[#D1871B] shrink-0" />
              <h3 className="font-serif text-base sm:text-lg font-bold leading-snug text-[#1F2937]">
                {confirmedTx
                  ? confirmedTx.tx_type === 'Physical Metal Release'
                    ? 'Physical Precious Metal Release Initiated'
                    : 'Vault Transaction Submitted'
                  : 'Transaction Security Verification'}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close transaction verification modal"
            className="p-1.5 text-[#6B7280] hover:text-[#1F2937] hover:bg-[#E5E7EB] rounded shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedTx ? (() => {
          const isPhysicalRelease = confirmedTx.tx_type === 'Physical Metal Release';
          const details = confirmedTx.account_details || draft.account_details || {};
          const metalAndQty =
            details.release_quantity && details.metal_type
              ? `${details.release_quantity} of ${details.metal_type}`
              : confirmedTx.asset_summary || draft.asset_summary;

          return (
            <div className="p-4 sm:p-6 space-y-5">
              <div className="bg-[#FDF6EC] border border-[#E5A93B]/60 rounded-md p-4 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D1871B] shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 space-y-1.5 min-w-0">
                  <p className="text-sm font-bold text-amber-950">
                    {isPhysicalRelease
                      ? 'Physical Precious Metal Release Initiated'
                      : 'Transaction Submitted — Status: Pending Admin & Treasury Review'}
                  </p>
                  <p className="leading-relaxed">
                    {isPhysicalRelease ? (
                      <>
                        Your physical release request for{' '}
                        <strong className="text-amber-950">{metalAndQty}</strong> has been submitted
                        and is currently <strong>Pending</strong> compliance &amp; vault dispatch
                        clearance. Please check your email inbox (
                        <strong className="text-amber-950 break-all">{client.email}</strong>) for further
                        notice, armored tracking details, and dispatch confirmation.
                      </>
                    ) : (
                      'Your 6-digit email OTP verification succeeded and this request has been logged into the BullionStar treasury ledger for compliance review.'
                    )}
                  </p>
                </div>
              </div>

              <div className="bg-[#F8FAFC] border border-slate-200 rounded p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">{t('portal.txColStatus')}</span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-[#FDF6EC] border border-[#E5A93B]/70 text-[#B87312] font-bold">
                    <Clock className="w-3 h-3" />
                    <span>{t('status.Pending')}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 shrink-0">Reference ID</span>
                  <span className="font-mono font-bold text-[#1F2937] text-[11px] break-all text-right">
                    {confirmedTx.id}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 shrink-0">Transaction Type</span>
                  <span className="font-bold text-[#1F2937] text-right">{confirmedTx.tx_type}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 shrink-0">Asset / Order</span>
                  <span className="font-semibold text-[#1F2937] text-right break-words min-w-0">
                    {confirmedTx.asset_summary || draft.asset_summary}
                  </span>
                </div>
                {confirmedTx.amount_usd > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Estimated Value</span>
                    <span className="font-mono font-bold text-[#1F2937] tabular-nums">
                      {formatMoney(confirmedTx.amount_usd)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">
                    {isPhysicalRelease ? 'Release Method' : 'Settlement Rail'}
                  </span>
                  <span className="font-semibold text-slate-800 text-right">
                    {confirmedTx.settlement_rail}
                  </span>
                </div>

                {isPhysicalRelease && (
                  <div className="pt-2.5 mt-2 border-t border-slate-200 space-y-1.5">
                    <div className="font-bold text-[#1F2937]">
                      Destination Delivery / Recipient Summary
                    </div>
                    <div className="text-slate-700 leading-relaxed">
                      <div className="font-semibold text-[#1F2937]">
                        {details.recipient_name} · {details.phone}
                      </div>
                      <div>{details.street_address}</div>
                      <div>
                        {[details.city, details.state, details.postal_code]
                          .filter(Boolean)
                          .join(', ')}
                      </div>
                      <div className="font-semibold">{details.country}</div>
                      {details.delivery_notes && (
                        <div className="text-[11px] text-slate-500 mt-1">
                          Instructions: {details.delivery_notes}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-2">
                {onViewTransactions && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onViewTransactions();
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 min-h-[44px] bg-white hover:bg-[#FDF6EC] border-[1.5px] border-[#D1871B] text-[#D1871B] text-xs font-bold rounded inline-flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D1871B]" />
                    <span>View in Transactions Tab</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 min-h-[44px] bg-[#D1871B] hover:bg-[#B87312] text-white text-xs font-bold rounded"
                >
                  {t('common.done')}
                </button>
              </div>
            </div>
          );
        })() : (
          <form onSubmit={handleVerifySubmit} className="p-4 sm:p-6 space-y-4">
            <div className="bg-[#F8FAFC] border border-slate-200 rounded p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500 shrink-0">Operation</span>
                <span className="font-bold text-[#1F2937] text-right">{draft.tx_type}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500 shrink-0">Details</span>
                <span className="font-semibold text-[#1F2937] text-right break-words min-w-0">{draft.asset_summary}</span>
              </div>
              {draft.amount_usd > 0 && (
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-500 shrink-0">Amount (USD Eq.)</span>
                  <span className="font-mono font-bold text-[#1F2937] tabular-nums">
                    {formatMoney(draft.amount_usd)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-3">
                <span className="text-slate-500 shrink-0">Settlement Rail</span>
                <span className="font-semibold text-slate-800 text-right break-words min-w-0">
                  {draft.settlement_rail}
                </span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded p-3.5 flex items-start gap-3">
              <MailCheck className="w-5 h-5 text-[#D1871B] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700 leading-relaxed min-w-0">
                <p className="font-bold text-[#1F2937]">Mandatory 6-Digit Email One-Time Passcode</p>
                <p className="mt-0.5">
                  Enter the 6-digit security code sent to{' '}
                  <strong className="text-[#1F2937] break-all">{client.email}</strong>.
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="tx-otp-code-input"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t('auth.otpLabel')}
              </label>
              <input
                id="tx-otp-code-input"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                required
                autoFocus
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
                placeholder="000000"
                className="w-full px-4 py-3 text-center text-xl font-mono font-bold tracking-[0.45em] border border-[#D1D5DB] rounded focus:outline-none focus:border-[#D1871B]"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded p-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {infoMsg && !error && (
              <div className="flex items-start gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded p-2.5">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{infoMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || otpCode.length !== 6}
              className="w-full py-2.5 bg-[#D1871B] hover:bg-[#B87312] disabled:opacity-60 text-white font-bold text-sm rounded transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {submitting ? 'Verifying & Submitting...' : 'Verify 6-Digit Code & Submit Request'}
              </span>
            </button>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs">
              <button
                type="button"
                onClick={onClose}
                className="text-slate-600 hover:text-[#1F2937] font-medium"
              >
                {t('portal.cancelRequest')}
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={resendCooldown > 0 || resending}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1F2937] hover:text-[#D1871B] disabled:text-slate-400 disabled:cursor-not-allowed"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${resending ? 'animate-spin' : ''}`} />
                <span>
                  {resending
                    ? t('common.sending')
                    : resendCooldown > 0
                    ? t('auth.resendCooldown', { sec: resendCooldown })
                    : t('auth.resendCode')}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
