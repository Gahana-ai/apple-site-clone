import React from "react";
import { useRef, useState } from "react";
import './App.css';

import h1 from './assets/help/h1.png';
import h2 from './assets/help/h2.png';
import h3 from './assets/help/h3.png';
import h4 from './assets/help/h4.png';
import h5 from './assets/help/h5.png';
import h6 from './assets/help/h6.png';
import h7 from './assets/help/h7.png';

import left_arrow from './assets/left-arrow.png';
import right_arrow from './assets/right-arrow.png';

function Help(){

    const products = [
        {
            tag : "",
            title: "Shop with a Specialist over video",
            subtitle: "Choose your next device in a guided, one-way video session.",
            image: h1,
            text: "dark"
        },
        {
            tag : "APPLE SPECIALIST",
            title: "Shop one on one with a Specialist online.",
            subtitle: "",
            image: h2,
            text: "dark"
        },
        {
            tag : "Today at Apple",
            title: "Explore Apple Intelligence",
            subtitle: "Come and try it for yourself in a free session at the Apple Store.",
            image: h3,
            text: "dark"
        },
        {
            tag : "Today at Apple",
            title: "Join free sessions at your Apple Store.",
            subtitle: "Learn about the latest features and how to go further with your Apple devices.",
            image: h4,
            text: "dark"
        },
        {
            tag : "SMALL BUSINESS",
            title: "From enterprise to small business,we'll work with you.¹",
            subtitle: "",
            image: h5,
            text: "white"
        },
        {
            tag : "PERSONAL SETUP",
            title: "Set up your new device with help from a Specialist.",
            subtitle: "Let us guide you through data transfer, the latest features and more, in an online, one-to-one session.",
            image: h6,
            text: "dark"
        },
        {
            tag : "WATCH AND LEARN",
            title: "Need support? Our teams are here for you.",
            subtitle: "",
            image: h7,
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
    <section className="help"> 
        <h2>Help is here. <span>Whenever and however you need it.</span></h2>
        <div className="slider-wrapper">
            
            {showLeft && 
                <button className="arrow left" onClick={scrollLeft}>
                    <img src={left_arrow} alt="left arrow"/>
                </button>
            }

            <div className="cards" ref={sliderRef} onScroll={checkScroll}>
                {
                    products.map((item, index) => (
                        <div key={index} className={`card ${item.text}`} style={{ backgroundImage: `url(${item.image})` }}>
                            <div className="overlay">
                                {item.tag && <p className="tag">{item.tag}</p>}
                                {!item.tag && <div className="space"/>}
                                <h3>{item.title}</h3>
                                <p>{item.subtitle}</p>
                            </div>
                        </div>
                    ))
                }
            </div>

            <button className="arrow right" onClick={scrollRight}>
                <img src={right_arrow} alt="right arrow"/>
            </button>

        </div>
    </section>
)
}

export default Help;