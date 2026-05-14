import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hero from './Hero';
import Deals from './Deals';
import CategorySection from './CategorySection';
import InquiryForm from './InquiryForm';
import RecommendedItems from './RecommendedItems';
import Services from './Services';
import RegionSuppliers from './RegionSuppliers';
import { fetchProducts } from '../api';

import homeBanner from '../assets/Image/backgrounds/image 98.png';
import electronicsBanner from '../assets/Image/backgrounds/image 106.png';

const HomePage = () => {
  const navigate = useNavigate();
  const [homeItems, setHomeItems] = useState([]);
  const [techItems, setTechItems] = useState([]);

useEffect(() => {
    // Fetch Apparel
    fetchProducts({ category: 'Apparel', limit: 8 })
      .then(({ data }) => {
        // Log this to see if data is actually arriving
        console.log("Apparel Data:", data); 
        if (data && data.products) {
          setHomeItems(data.products);
        }
      })
      .catch((err) => console.log("Fetch error:", err));

// Fetch Accessories
    fetchProducts({ category: 'Accessories', limit: 8 })
      .then(({ data }) => {
        if (data && data.products) {
          setTechItems(data.products);
        }
      })
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  return (
    <div className="container">
      <Hero />
      <Deals />

      <CategorySection
        title="Home and outdoor"
        bannerBg="#FFE6BF"
        bannerImg={homeBanner}
        items={homeItems}
      />

      <CategorySection
        title="Consumer electronics"
        bannerBg="#E5F1FF"
        bannerImg={electronicsBanner}
        items={techItems}
      />

      <InquiryForm />
      <RecommendedItems />
      <Services />
      <RegionSuppliers />
    </div>
  );
};

export default HomePage;
