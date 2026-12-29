import { formatPrice, newYearOffer } from "./data";

// Exclusive, high-contrast landing banner for the 2027 New Year Offer
// (new template/Offer.html — "SINGLE RESPONSIVE WEBSITE COMPONENT —
// ENGINEERING HANDOVER"). Placed first on the page, above the Hero, so the
// offer is visible without scrolling. The CTA jumps to the full offer card
// (#new-year-offer) in the Membership section, where inclusions and the
// bank-transfer payment details live — this banner is the teaser, not a
// second copy of the payment flow.
export const LifelongOfferBanner = () => {
    const savings = newYearOffer.regularPrice - newYearOffer.price;
    const percentOff = Math.round((1 - newYearOffer.price / newYearOffer.regularPrice) * 100);

    return (
        <section className="rg-ny-banner" aria-labelledby="rg-ny-banner-heading">
            <div className="rg-ny-banner-frame">
                <div className="rg-ny-banner-brand" aria-label="Infinite World Markets Academy">
                    <span className="rg-ny-banner-mark" aria-hidden="true">IWM</span>
                    <div>
                        <div className="rg-ny-banner-brand-name">IWM ACADEMY</div>
                        <span className="rg-ny-banner-brand-full">INFINITE WORLD MARKETS</span>
                    </div>
                </div>

                <div className="rg-ny-banner-grid">
                    <div className="rg-ny-banner-copy">
                        <div className="rg-ny-banner-kicker">EXCLUSIVE 2027 NEW YEAR OFFER</div>
                        <h1 id="rg-ny-banner-heading">Lifelong Membership</h1>
                        <p className="rg-ny-banner-lead">One payment. Lifelong learning.</p>
                        <div className="rg-ny-banner-urgency">
                            <strong>{newYearOffer.seatsNote}</strong>
                            <p>Secure your place before the offer closes.</p>
                        </div>
                    </div>

                    <div className="rg-ny-banner-price">
                        <p className="rg-ny-banner-price-label">2027 NEW YEAR PRICE</p>
                        <p className="rg-ny-banner-regular">
                            Regular price <s>{formatPrice(newYearOffer.regularPrice)}</s>
                        </p>
                        <p className="rg-ny-banner-amount">{formatPrice(newYearOffer.price)}</p>
                        <p className="rg-ny-banner-currency">USD · ONE-TIME PAYMENT</p>
                        <div className="rg-ny-banner-savings">
                            <strong>Save {formatPrice(savings)}</strong>
                            <p>Nearly {percentOff}% off the regular price</p>
                        </div>
                        <a className="rg-ny-banner-cta" href="#new-year-offer">
                            Claim Your Lifelong Membership →
                        </a>
                        <p className="rg-ny-banner-no-renewal">No recurring membership fees</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
