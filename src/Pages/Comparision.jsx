import '../Components/Header.css'
import '../Components/SearchBar.css'
import '../Components/BestDeal.css'
import '../Components/VendorDeal.css'
import '../Components/DealList.css'
import Header from '../Components/Header.jsx'
import SearchBar from '../Components/SearchBar.jsx'
import Main from '../Components/Main.jsx'

import { useState } from 'react'

export default function Comparision() {
    const [clicked, setClicked] = useState(false);
    const [loading, setLoading] = useState(false);
    const [comparisonData, setComparisonData] = useState(null);

    async function HandleSubmit(selectedPlatforms, searchText, file) {
        setClicked(true);
        setLoading(true);
        setComparisonData(null);

        try {
            const formData = new FormData();
            formData.append("productName", searchText || "");
            if (file) {
                formData.append("file", file);
            }

            // Simulating only sending selected platforms if needed by backend, 
            // but for now Gemini prompts are generic.

            const response = await fetch("/api/compare", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();
            setComparisonData(data);
        } catch (error) {
            console.error("Error fetching comparison:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Header />
            <SearchBar HandleSubmit={HandleSubmit} />
            {loading && <div style={{ textAlign: 'center', marginTop: '20px' }}>Loading best deals for you...</div>}
            {clicked && !loading && comparisonData && <Main data={comparisonData} />}
        </>
    );
}