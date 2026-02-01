import fs from 'fs';
import axios from 'axios';

const BASE_URL = 'https://romshaf.com';
const API_URL = 'http://localhost:5000/api/products'; 

async function generateSitemap() {
  try {
    const response = await axios.get(API_URL);
    const products = response.data;

    const staticRoutes = [
      { url: '/', priority: '1.0' },
      { url: '/shop', priority: '0.8' },
      { url: '/about', priority: '0.5' },
    ];

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    staticRoutes.forEach(route => {
      xml += `  <url>\n    <loc>${BASE_URL}${route.url}</loc>\n    <priority>${route.priority}</priority>\n  </url>\n`;
    });

    products.forEach(product => {
      xml += `  <url>\n    <loc>${BASE_URL}/product/${product._id}</loc>\n    <priority>0.7</priority>\n  </url>\n`;
    });

    xml += `</urlset>`;

    fs.writeFileSync('./public/sitemap.xml', xml);
    console.log('✅ Success: Sitemap updated with latest products!');
  } catch (error) {
    console.error('❌ Error generating sitemap:', error.message);
  }
}

generateSitemap();