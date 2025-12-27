import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from '../pages/Home';
import Article from '../pages/Article';
import LocalDiaryArticle from '../pages/LocalDiaryArticle';
import LocalGemArticle from '../pages/LocalGemArticle';
const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/studio/:slug" element={<Article />} />
      <Route path="/local/style/:id" element={<LocalDiaryArticle />} />
      <Route path="/local/gem/:id" element={<LocalGemArticle/>} />
    </Routes>
  )
}

export default AppRoutes