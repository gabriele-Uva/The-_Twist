import Layout from "./Layout.jsx";

import Game from "./Game";

import Home from "./Home";

import Lobby from "./Lobby";

import Profile from "./Profile";

import Tutorial from "./Tutorial";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Game: Game,
    
    Home: Home,
    
    Lobby: Lobby,
    
    Profile: Profile,
    
    Tutorial: Tutorial,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Game />} />
                
                
                <Route path="/Game" element={<Game />} />
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Lobby" element={<Lobby />} />
                
                <Route path="/Profile" element={<Profile />} />
                
                <Route path="/Tutorial" element={<Tutorial />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}