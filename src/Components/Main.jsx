import BestDeal from "./BestDeal"
import DealList from "./DealList"

import './BestDeal.css'
import './DealList.css'
import NetEffectivePrice from "./NetEffectivePrice"


export default function Main({ data }) {
    return (
        <>
            <BestDeal
                productName={data?.bestDeal?.productName}
                bestPrice={data?.bestDeal?.bestPrice}
                bestVendor={data?.bestDeal?.bestVendor}
            />
            <DealList deals={data?.deals} />
            <NetEffectivePrice />
        </>
    )
}