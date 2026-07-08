import React from "react";
import { useRef, useState, useEffect } from "react";
import './App.css';

import a1 from './assets/access/a1.png';
import a2 from './assets/access/a2.png';
import a3 from './assets/access/a3.png';
import a4 from './assets/access/a4.png';
import a5 from './assets/access/a5.png';
import a6 from './assets/access/a6.png';
import a7 from './assets/access/a7.png';
import a8 from './assets/access/a8.png';
import a9 from './assets/access/a9.png';
import a10 from './assets/access/a10.png';
import a11 from './assets/access/a11.png';

import left_arrow from './assets/left-arrow.png';
import right_arrow from './assets/right-arrow.png';

function Access(){

    const products = [
        {
            tag : "",
            title: "Here and wow.",
            subtitle: "The accessories you love.In a fresh mix of colours.",
            image: a1,
            text: "dark"
        },
        {
            tag : "New",
            title: "iPhone 17 Pro Silicone Case with MagSafe-Bright Guava",
            subtitle: "",
            price: "MRP ₹4900.00 (Incl.of all taxes)",
            image: a2,
            text: "dark"
        },
        {
            tag : "New",
            title: "Crossbody Strap-Bright Guava",
            subtitle: "",
            price: "MRP ₹5900.00 (Incl.of all taxes)",
            image: a3,
            text: "dark"
        },
        {
            tag : "",
            title: "MagSafe Charger(1m)",
            subtitle: "",
            price: "MRP ₹4500.00 (Incl.of all taxes)",
            image: a4,
            text: "dark"
        },
        {
            tag : "New",
            title: "iPhone 17e Clear Case with MagSafe",
            subtitle: "",
            price: "MRP ₹4900.00 (Incl.of all taxes)",
            image: a5,
            text: "dark"
        },
        {
            tag : "",
            title: "46mm Clementine Sport Band-M/L",
            subtitle: "",
            price: "MRP ₹4500.00 (Incl.of all taxes)",
            image: a6,
            text: "dark"
        },
        {
            tag : "",
            title: "Magic Keyboard for iPad Air 13'(M4)-US English-Black",
            subtitle: "",
            price: "MRP ₹29900.00 (Incl.of all taxes)",
            image: a7,
            text: "dark"
        },
        {
            tag : "",
            title: "iPhone Air MagSafe Battery",
            subtitle: "",
            price: "MRP ₹11900.00 (Incl.of all taxes)",
            image: a8,
            text: "dark"
        },
        {
            tag : "",
            title: "iPhone Air Bumper-Tan",
            subtitle: "",
            price: "MRP ₹3900.00 (Incl.of all taxes)",
            image: a9,
            text: "dark"
        },
        {
            tag : "",
            title: "20W USB-C Power Adapter",
            subtitle: "",
            price: "MRP ₹2190.00 (Incl.of all taxes)",
            image: a10,
            text: "dark"
        },
        {
            tag : "",
            title: "Explore all accessories",
            subtitle: "",
            price: "",
            image: a11,
            text: "dark"
        }
    ]

    const sliderRef = useRef(null);
    const [showLeft, setShowLeft] = useState(false);

    const checkScroll = () => {
        const slider = sliderRef.current;
        if (slider) {
            setShowLeft(slider.scrollLeft > 10);
        }
    }

    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);

    const scrollLeft = () => {
        sliderRef.current.scrollBy({
            left: -400, 
            behavior : "smooth"
        });
        setTimeout(checkScroll, 300);
    }

    const scrollRight = () => {
        sliderRef.current.scrollBy({
            left: 400,
            behavior : "smooth"
        });
        setTimeout(checkScroll, 300);
    }

    return(
    <section className="access"> 
        <h2>Accessories. <span>Essentials that pair perfectly with your favourite devices.</span></h2>
        <div className="slider-wrapper">
            
            {showLeft && 
                <button className="arrow left" onClick={scrollLeft}>
                    <img src={left_arrow} alt="left arrow"/>
                </button>
            }

            <div className="cards" ref={sliderRef} onScroll={checkScroll}>
                {
                    products.map((item, index) => {
                        const isFirstOrLast = index === 0 || index === products.length - 1;
                        
                        return (
                            <div key={index} className={`card ${item.text}`} style={{ backgroundImage: `url(${item.image})` }}>
                                {isFirstOrLast ? (
                                    <div className="overlay">
                                        {item.tag && <p className="tag">{item.tag}</p>}
                                        {!item.tag && <div className="space"/>}
                                        <h3>{item.title}</h3>
                                        <p>{item.subtitle}</p>
                                        {item.price && <span>{item.price}</span>}
                                    </div>
                                ) : (
                                    <div className="overlay-bottom">
                                        {item.tag && <p className="tag">{item.tag}</p>}
                                        <h3>{item.title}</h3>
                                        {item.price && <span className="price-inline">{item.price}</span>}
                                    </div>
                                )}
                            </div>
                        );
                    })
                }
            </div>

            <button className="arrow right" onClick={scrollRight}>
                <img src={right_arrow} alt="right arrow"/>
            </button>

        </div>
    </section>
)
}

export default Access;