import './BestDeal.css'

export default function BestDeal({ productName, bestPrice, bestVendor }){
    return(
        <div className="bestDealSection">
            <div className="productdetails">
                <span className="smartdeallabel">
                Smart Deal!
                </span>
                <h2 className="productTitle">
                {productName || 'Sony WH-1000XM5 Headphones'}
                </h2>
                <p className="productPrice">
                {bestPrice || '₹27,990'}
                </p>
                <div className="bestDealTag">
                Best Overall Deal: {bestVendor || 'Flipkart'}
                </div>
            </div>
            <div className="productImageContainer">
                <img 
                src="https://placehold.co/180x180/0f0f0f/fff?text=Product" 
                alt={productName || 'Headphones'} 
                className="productImage" 
                />
            </div>
        </div>
    )
}