import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import Home from './pages/Home';
import About from './pages/About';
import Header from './components/Header';
import NotFoundPage from './pages/NotFound';
import CoinDetails from './pages/CoinDetails';
const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [limit, setLimit] = useState(10);
    const [filter, setFilter] = useState('');
    const [sortBy, setSortBy] = useState('market_cap_desc');

    useEffect(() => {
        const fetchCoins = async () => {
            setLoading(true);
            try {
                const res = await fetch(
                    `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
                );
                if (!res.ok) throw new Error('Failed to fetch data');
                const data = await res.json();
                setCoins(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCoins();
        // fetch(API_URL)
        //     .then((res) => {
        //         if (!res.ok) throw new Error('Failed to fetch data');
        //         return res.json();
        //     })
        //     .then((data) => {
        //         console.log(data);
        //         setCoins(data);
        //         setLoading(false);
        //     })
        //     .catch((err) => {
        //         setError(err.message);
        //         setLoading(false);
        //     });
    }, [limit]);

    return (
        <>
            <Header />
            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            coins={coins}
                            filter={filter}
                            setFilter={setFilter}
                            limit={limit}
                            setLimit={setLimit}
                            sortBy={sortBy}
                            setSortBy={setSortBy}
                            loading={loading}
                            error={error}
                        />
                    }
                />
                <Route path="/about" element={<About />} />
                <Route path="/coin/:id" element={<CoinDetails />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </>
    );
};

export default App;
