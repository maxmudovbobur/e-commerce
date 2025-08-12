import React, { useEffect, useState } from 'react';
import '../components/Home.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import Photo from '../assets/Frame 560.png';

function Home() {
  const [data, setData] = useState([]);
  const discounts = ['-10%', '-20%', '-30%', '-40%', '-50%', '-60%', '-70%', '-80%'];

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.log('xatolik ', err));
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const [deadline] = useState(() => {
    const now = new Date();
    now.setDate(now.getDate() + 4);
    return now;
  });

  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const distance = deadline - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((distance / (1000 * 60)) % 60),
          seconds: Math.floor((distance / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  const [visibleCount, setVisibleCount] = useState(5);
  const [startIndex, setStartIndex] = useState(0);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 5);
  };

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(prev => prev - 1);
  };

  const handleNext = () => {
    if (startIndex + visibleCount < data.length) setStartIndex(prev => prev + 1);
  };

  const [clickCounts, setClickCounts] = useState({});
  const [redButtons, setRedButtons] = useState({});

  const [selectedCardId, setSelectedCardId] = useState(null);

  const handleButtonClick = (id) => {
    setClickCounts(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setRedButtons(prev => ({ ...prev, [id]: true }));
  };

  const handleLike2Click = (id) => {
    if (selectedCardId === id) {
      setSelectedCardId(null);
    } else {
      setSelectedCardId(id);
    }
  };

  const visibleCards = selectedCardId
    ? data.filter(item => item.id === selectedCardId)
    : data.slice(startIndex, startIndex + visibleCount);

  return (
    <>
      <div className="Home">
        <div className="home">
          <p>Woman’s Fashion </p>
          <p>xaaa</p>
          <p>Men’s Fashion</p>
          <p>Electronics</p>
          <p>Home & Lifestyle</p>
          <p>Medicine</p>
          <p>Sports & Outdoor</p>
          <p>Baby’s & Toys</p>
          <p>Groceries & Pets</p>
          <p>Health & Beauty</p>
        </div>
        <div className="home1">
          <Slider {...settings}>
            {[...Array(5)].map((_, i) => (
              <div className="card" key={i}>
                <img src={Photo} alt="banner" />
              </div>
            ))}
          </Slider>
        </div>
      </div>




      <div className="Soat">
        <div className="matn">
          <h1>Flash Sales</h1>
        </div>
        <div className="soat">
          <div className="time-box">
            <p>Day</p>
            <span>{String(timeLeft.days || 0).padStart(2, '0')}:</span>
          </div>
          <div className="time-box">
            <p>Hour</p>
            <span>{String(timeLeft.hours || 0).padStart(2, '0')}:</span>
          </div>
          <div className="time-box">
            <p>Minute</p>
            <span>{String(timeLeft.minutes || 0).padStart(2, '0')}:</span>
          </div>
          <div className="time-box">
            <p>Second</p>
            <span>{String(timeLeft.seconds || 0).padStart(2, '0')}</span>
          </div>
        </div>
        <div className="strelka">
          <button onClick={handlePrev}>
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
              <path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z" />
            </svg>
          </button>
          <button onClick={handleNext}>
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
              <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
            </svg>
          </button>
        </div>
      </div>




      <div className="container">
        {visibleCards.map((item, index) => (
          <div
            className="cards"
            key={item.id}
            style={
              selectedCardId === item.id
                ? { width: '80%', margin: '0 auto', transform: 'scale(1.1)', transition: 'all 0.3s ease' }
                : {}
            }
          >
            <div className="discount-badge">
              {discounts[index % discounts.length]}
            </div>
            <div className="lake">
              <img src={item.image} alt={item.title} />
              <div className="like">
                <div className="like1" style={{ textAlign: "center" }}>
                  <div>{clickCounts[item.id] || 0}</div>
                  <button onClick={() => handleButtonClick(item.id)}>
                    <svg xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill={redButtons[item.id] ? "red" : "#000000"}>
                      <path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" />
                    </svg>
                  </button>
                </div>
                <div className="like2">
                  <button onClick={() => handleLike2Click(item.id)}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                      <path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <h1>{item.id}</h1>
            <p>{item.title}</p>
            <p>{item.price}$</p>
          </div>
        ))}

        {!selectedCardId && visibleCount < data.length && (
          <center>
            <button className="view-btn" onClick={handleLoadMore}>
              View All Products
            </button>
          </center>
        )}
      </div>





      <div className="containerr2">
        <h1>Browse By Category</h1>
        <div className="butt">
          <button>
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
              <path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z" />
            </svg>
            </button>
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
              <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
            </svg>
            </button>
        </div>
      </div>
      <div className="category">
        <div className="bir">
          <center>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M480-140q17 0 28.5-11.5T520-180q0-17-11.5-28.5T480-220q-17 0-28.5 11.5T440-180q0 17 11.5 28.5T480-140ZM200-40q-33 0-56.5-23.5T120-120v-720q0-33 23.5-56.5T200-920h560q33 0 56.5 23.5T840-840v720q0 33-23.5 56.5T760-40H200Zm0-200v120h560v-120H200Zm0-80h560v-400H200v400Zm0-480h560v-40H200v40Zm0 0v-40 40Zm0 560v120-120Z"/></svg>
          </center>
        <p>Phones</p>
        </div>
        <div className="bir">
          <center>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M320-120v-40l80-80H160q-33 0-56.5-23.5T80-320v-440q0-33 23.5-56.5T160-840h640q33 0 56.5 23.5T880-760v440q0 33-23.5 56.5T800-240H560l80 80v40H320ZM160-440h640v-320H160v320Zm0 0v-320 320Z"/></svg>
          </center>
        <p>Computers</p>
        </div>
        <div className="bir">
          <center>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M360-400v-160h60v160h-60Zm90 0v-120h60v120h-60Zm90 0v-80h60v80h-60ZM420-800h120-120Zm0 640h120-120Zm-60 80-54-182q-48-38-77-95t-29-123q0-66 29-123t77-95l54-182h240l54 182q48 38 77 95t29 123q0 66-29 123t-77 95L600-80H360Zm120-200q83 0 141.5-58.5T680-480q0-83-58.5-141.5T480-680q-83 0-141.5 58.5T280-480q0 83 58.5 141.5T480-280Zm-76-470q20-5 38.5-8t37.5-3q19 0 37.5 3t38.5 8l-16-50H420l-16 50Zm16 590h120l16-50q-20 5-38.5 7.5T480-200q-19 0-37.5-2.5T404-210l16 50Z"/></svg>
          </center>
        <p>SmartWatch</p>
        </div>
        <div className="bir">
          <center>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Zm0-80h640v-480H638l-73-80H395l-73 80H160v480Zm320-240Z"/></svg>
          </center>
        <p>Camera</p>
        </div>
        <div className="bir">
          <center>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M360-120H200q-33 0-56.5-23.5T120-200v-280q0-75 28.5-140.5t77-114q48.5-48.5 114-77T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480v280q0 33-23.5 56.5T760-120H600v-320h160v-40q0-117-81.5-198.5T480-760q-117 0-198.5 81.5T200-480v40h160v320Zm-80-240h-80v160h80v-160Zm400 0v160h80v-160h-80Zm-400 0h-80 80Zm400 0h80-80Z"/></svg>
          </center>
        <p>HeadPhones</p>
        </div>
        <div className="bir">
          <center>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M160-240q-33 0-56.5-23.5T80-320v-320q0-33 23.5-56.5T160-720h640q33 0 56.5 23.5T880-640v320q0 33-23.5 56.5T800-240H160Zm0-80h640v-320H160v320Zm120-40h80v-80h80v-80h-80v-80h-80v80h-80v80h80v80Zm300 0q25 0 42.5-17.5T640-420q0-25-17.5-42.5T580-480q-25 0-42.5 17.5T520-420q0 25 17.5 42.5T580-360Zm120-120q25 0 42.5-17.5T760-540q0-25-17.5-42.5T700-600q-25 0-42.5 17.5T640-540q0 25 17.5 42.5T700-480ZM160-320v-320 320Z"/></svg>
          </center>
        <p>Gaming</p>
        </div>
      </div>


      <div className="component">
        <h1>Best Selling Products</h1>
        <div className="btn">
        <button>View All</button>
        </div>
      </div>
      <div className="contiiner">
        {visibleCards.map((item, index) => (
          <div
            className="cardss"
            key={item.id}
            style={
              selectedCardId === item.id
                ? { width: '80%', margin: '0 auto', transform: 'scale(1.1)', transition: 'all 0.3s ease' }
                : {}
            }
          >
            <div className="discount-badge2">
              {discounts[index % discounts.length]}
            </div>
            <div className="lakes">
              <img src={item.image} alt={item.title} />
              <div className="likes">
                <div className="likes1" style={{ textAlign: "center" }}>
                  <div>{clickCounts[item.id] || 0}</div>
                  <button onClick={() => handleButtonClick(item.id)}>
                    <svg xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill={redButtons[item.id] ? "red" : "#000000"}>
                      <path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" />
                    </svg>
                  </button>
                </div>
                <div className="likes2">
                  <button onClick={() => handleLike2Click(item.id)}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000">
                      <path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <h1>{item.id}</h1>
            <p>{item.title}</p>
            <p>{item.price}$</p>
          </div>
        ))}

       
      </div>
    </>
  );
}

export default Home;
