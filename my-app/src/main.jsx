import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './homePage/App.jsx'
import VideoPage from './singleVideoPage/VideoPage.jsx'
import SearchResultPage from './searchResultPage/SearchResultPage.jsx'
import SignInPage from './signInPage/SignInPage.jsx'
import { BrowserRouter, Routes, Route } from "react-router";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}/>
        <Route path='/videos/:videoId' element={<VideoPage />}/>
        <Route path='/results' element={<SearchResultPage />}/>
        <Route path='/signin' element={<SignInPage />}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>
  
)
