import './NetEffectivePrice.css';

export default function NetEffectivePrice() {
  return (
    <div className="netPriceContainer">
      <div className="netPriceContent">
        <p className="netPriceTitle">
          Net Effective Price <span className="netPriceSubtitle">(with coupons)</span>
        </p>
        <p className="netPriceValue">₹27,900</p>
      </div>
    </div>
  );
}
