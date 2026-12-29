import { useState } from "react";
import { desks, formatPrice, newYearOffer, newYearOfferBankDetails, newYearOfferDiscordInvite } from "./data";

// 2027 New Year Offer: a one-time "Lifelong Membership" featured alongside
// the existing monthly/annual plans in Membership.tsx (new template/New
// year.pdf). Pricing and inclusions are the proposed scope only — final
// approval is still pending. No hosted checkout link exists for this price,
// so payment is collected manually by bank transfer (new template/
// bankdetail.jpeg) until an automated checkout is wired up.
export const NewYearOffer = () => {
    const [showBankDetails, setShowBankDetails] = useState(false);

    return (
        <div id="new-year-offer" className="rg-newyear-offer">
            <div className="rg-newyear-head">
                <div className="rg-newyear-head-row">
                    <span className="rg-eyebrow">2027 New Year Offer · one-time, not a subscription</span>
                    <span className="rg-seats-badge">{newYearOffer.seatsNote}</span>
                </div>
                <h3>Lifelong Membership</h3>
                <p>
                    Celebrate the New Year with a premium, one-time membership: a single payment for
                    ongoing access to IWM Academy's educational Learning Labs and member resources.
                    Offered to a limited number of students for 2027 — few seats only.
                </p>
            </div>

            <div className="rg-plan-overview">
                <div>
                    <span className="rg-eyebrow">PROPOSED INCLUSIONS</span>
                    <div className="rg-bundle-includes">
                        {desks.map((d) => (
                            <span className="rg-bundle-chip" key={d.key}>
                                ✓ {d.name}
                            </span>
                        ))}
                        <span className="rg-bundle-chip">✓ Member learning resources</span>
                        <span className="rg-bundle-chip">✓ Member account access</span>
                    </div>
                </div>
                <div>
                    <div className="rg-tiny">OFFER PRICE</div>
                    <div className="rg-price">
                        <span className="rg-price-amount">{formatPrice(newYearOffer.price)}</span>
                        <span className="rg-price-period">one-time</span>
                    </div>
                    <div className="rg-tiny" style={{ marginTop: 6 }}>
                        USD · one payment · no automatic renewal
                    </div>
                </div>
            </div>

            {newYearOffer.link ? (
                <a
                    className="rg-btn rg-ivory rg-full"
                    href={newYearOffer.link}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    CLAIM NEW YEAR OFFER →
                </a>
            ) : (
                <>
                    <button
                        className="rg-btn rg-ivory rg-full"
                        aria-expanded={showBankDetails}
                        onClick={() => setShowBankDetails((v) => !v)}
                    >
                        {showBankDetails ? "HIDE BANK TRANSFER DETAILS" : "CLAIM NEW YEAR OFFER →"}
                    </button>

                    {showBankDetails && (
                        <div className="rg-bank-details" aria-live="polite">
                            <div className="rg-bank-details-head">
                                <div>
                                    <span className="rg-eyebrow">Membership payment</span>
                                    <h4>Bank transfer details</h4>
                                </div>
                                <span className="rg-bank-currency">USD</span>
                            </div>

                            <div className="rg-bank-grid">
                                <div className="rg-bank-row">
                                    <span className="rg-bank-label">BANK</span>
                                    <strong className="rg-bank-value">{newYearOfferBankDetails.bank}</strong>
                                </div>
                                <div className="rg-bank-row">
                                    <span className="rg-bank-label">RECIPIENT</span>
                                    <strong className="rg-bank-value">{newYearOfferBankDetails.recipient}</strong>
                                </div>
                                <div className="rg-bank-row">
                                    <span className="rg-bank-label">IBAN</span>
                                    <strong className="rg-bank-value">{newYearOfferBankDetails.iban}</strong>
                                </div>
                                <div className="rg-bank-row rg-bank-row-split">
                                    <div>
                                        <span className="rg-bank-label">BIC</span>
                                        <strong className="rg-bank-value">{newYearOfferBankDetails.bic}</strong>
                                    </div>
                                    <div>
                                        <span className="rg-bank-label">INTERMEDIARY BIC</span>
                                        <strong className="rg-bank-value">
                                            {newYearOfferBankDetails.intermediaryBic}
                                        </strong>
                                    </div>
                                </div>
                                <div className="rg-bank-row rg-bank-row-split">
                                    <div>
                                        <span className="rg-bank-label">ACCOUNT NUMBER</span>
                                        <strong className="rg-bank-value">
                                            {newYearOfferBankDetails.accountNumber}
                                        </strong>
                                    </div>
                                    <div>
                                        <span className="rg-bank-label">SORT CODE</span>
                                        <strong className="rg-bank-value">{newYearOfferBankDetails.sortCode}</strong>
                                    </div>
                                </div>
                                <div className="rg-bank-row">
                                    <span className="rg-bank-label">PAYMENT AMOUNT</span>
                                    <strong className="rg-bank-value">
                                        {formatPrice(newYearOffer.price)} · {newYearOfferBankDetails.currency}
                                    </strong>
                                </div>
                            </div>

                            <p className="rg-fineprint" style={{ marginTop: 14 }}>
                                Confirm the appropriate transfer route and currency with your bank. Include your
                                full name and email as the payment reference.
                            </p>

                            <div className="rg-discord-cta-wrap">
                                <a
                                    className="rg-discord-cta"
                                    href={newYearOfferDiscordInvite}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    JOIN OUR DISCORD — IT'S FREE →
                                </a>
                                <p className="rg-tiny" style={{ marginTop: 10, textAlign: "center" }}>
                                    After sending your transfer, join the Discord community and share your
                                    confirmation there so your Lifelong Membership can be verified and activated.
                                </p>
                            </div>
                        </div>
                    )}
                </>
            )}

            <p className="rg-fineprint" style={{ marginTop: 16 }}>
                Final included Learning Labs, lifelong-access terms, transferability and refund policy
                are subject to confirmation before launch. This is educational membership access only —
                not investment advice, personalized recommendations or a guarantee of returns.
            </p>
        </div>
    );
};
