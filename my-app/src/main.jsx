import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './homePage/App.jsx'
import VideoPage from './singleVideoPage/VideoPage.jsx'
import SearchResultPage from './searchResultPage/SearchResultPage.jsx'
import SignInPage from './signInPage/SignInPage.jsx'
import { BrowserRouter, Routes, Route } from "react-router";
import SignUpPage from './signInPage/SignUpPage.jsx'
import UserPage from './userPage/UserPage.jsx'
import CreatorPage from './creatorPage/CreatorPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}/>
        <Route path='/videos/:videoId' element={<VideoPage />}/>
        <Route path='/results' element={<SearchResultPage />}/>
        <Route path='/signin' element={<SignInPage />}/>
        <Route path='/signup' element={<SignUpPage />}/>
        <Route path='/userPage/:username' element={<UserPage />}/>
        <Route path='/creatorPage/:creatorName' element={<CreatorPage />}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>
  
)
