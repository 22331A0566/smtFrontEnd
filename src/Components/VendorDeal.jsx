import './VendorDeal.css';

export default function VendorDeal(props) {
  return (
    <div className="VendorSection">
      <span className="VendorLogoSection">
        <img src={props.image} alt={`${props.vendor} logo`} className="VendorLogo" height={30} />
      </span>

      <div className="VendorDetails">
        <p className="VendorPrice">{props.vendorPrice}</p>
        <p className="VendorRating">⭐ {props.vendorRating}/5</p>
        <button className={`VendorButton ${props.buttonStyle}`}>
          Go to Deal
        </button>
      </div>

      {props.vendorCoupon && (
        <div className="VendorCouponSection">
          <p className="CouponTitle">{props.vendorCouponTag}</p>
          <p className="CouponDetails">{props.vendorCoupon}</p>
        </div>
      )}
    </div>
  );
}
