import VendorDeal from "./VendorDeal"
import './VendorDeal.css'
import data from '../assets/data.js'

export default function DealList({ deals }) {
    const listToRender = deals || [];

    const VendorDeals = listToRender.map((datas, index) => {
        return <VendorDeal
            key={index}
            image={datas.logoUrl}
            vendor={datas.vendor}
            vendorPrice={datas.price}
            vendorRating={datas.rating}
            vendorCoupon={datas.coupon}
            vendorCouponTag={datas.couponTag}
            buttonStyle={datas.buttonStyle}
        />
    })

    return (
        <div className="DealListSection">
            <div className="DealList">
                {VendorDeals}
            </div>
        </div>
    )
}