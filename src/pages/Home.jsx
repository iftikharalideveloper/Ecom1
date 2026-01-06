import React, { useRef, useEffect } from 'react';
import '../css/Home.css';
import Card from '../components/Card';
import { productData } from '../data/products';
import useDocumentTitle from '../hooks/useDocumentTitle';

const Home = () => {
  useDocumentTitle('ECOM1-Home');

  const scrollRef = useRef();

  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollSpeed = 1; // pixels per interval
    const intervalTime = 20; // milliseconds

    const autoScroll = setInterval(() => {
      scrollContainer.scrollLeft += scrollSpeed;

      // Reset to start when end is reached
      if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
        scrollContainer.scrollLeft = 0;
      }
    }, intervalTime);

    return () => clearInterval(autoScroll);
  }, []);

  return (
    <>
      {/* Banner Section */}
      <div className="banner-container p-2">
        <div className="banner-content p-5">
          <h1>Our Summer Premium Collection</h1>
          <h3>New Arrival Reached</h3>
          <p>Hurry! Please visit and shop for new arrival items.</p>
          <div>
            <a href="" className='btn btn-banner'>Explore</a>
            <a href="" className='btn btn-banner'>Shop Now</a>
          </div>
        </div>
        <div className="banner-image p-5">
          <img src="../home.webp" alt="banner" style={{ width: '90%' }} />
        </div>
      </div>

      {/* New Arrivals */}
      <section>
        <div className="container card-section">
          <h1 className="text-center fw-bold display-3">New Arrivals</h1>
          <hr />

          {/* Horizontal scroll wrapper */}
          <div className="card-scroll-wrapper" ref={scrollRef}>
            {productData.map(product => (
              <div className="colCard" key={product.id}>
                <Card
                  image={product.image}
                  title={product.title}
                  description={product.description}
                  price={product.price}
                  category={product.category}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section>
        <div className="container">
          <h2 className='mt-5'>Feature Collection</h2>
          <hr />
          <div className="feature-section">
            <div className="feature-sub-section">
              <h2>Mobile Gadgets and Accessories!</h2>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section>
        <div className="container">
          <div className="news-letter-section">
            <h1>Subscribe to Newsletter</h1>
            <p>Discover & Stay up to date with our latest news, discounts, and products.</p>
            <form>
              <input type="text" placeholder='Name' />
              <input type="email" placeholder='Your Email Please!' />
              <a href="" className='btn'>Subscribe</a>
            </form>
            <small className='my-3 fw-bold'>Your email is safe with us. We don't spam.</small>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;