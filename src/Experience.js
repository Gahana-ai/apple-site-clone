import React from "react";
import { useRef, useState, useEffect } from "react";
import './App.css';

import e1 from './assets/experience/e1.png';
import e2 from './assets/experience/e2.png';
import e3 from './assets/experience/e3.png';
import e4 from './assets/experience/e4.png';
import e5 from './assets/experience/e5.png';
import e6 from './assets/experience/e6.png';
import e7 from './assets/experience/e7.png';

import left_arrow from './assets/left-arrow.png';
import right_arrow from './assets/right-arrow.png';


function Experience(){
    const service = [
        {
        tag: "",
        title:"Apple Intelligence.Create, communicate and get things done effortlessly. Footnote 2",
        desc:"",
        image:e1,
        text: "dark"
        },
        {
        tag: "TODAY AT APPLE",
        title:"Join the fun at Apple Camp",
        desc:"Create a helpful superhero in a free session on iPad. For kids aged 6–10.",
        image:e2,
        text: "dark"
        },
        {
        tag: "CONTINUITY",
        title:"Powerful alone. Superpowered together.",
        desc:"",
        image:e3,
        text: "dark"
        },
        {
        tag: "APPLE STORE APP",
        title:"Put your bow on it.",
        desc:"Make the gift unmistakably theirs with a personalised message created especially for them.",
        image:e4,
        text: "dark"
        },
        {
        tag: "",
        title:"Four Apple services. One easy subscription.",
        desc:"",
        image:e5,
        text: "dark"
        },
        {
        tag: "PERSONAL SETUP",
        title:"We’ve got you covered.",
        desc:"",
        image:e6,
        text: "dark"
        },
         {
        tag: "HOME",
        title:"See how one app can control your entire home.",
        desc:"",
        image:e7,
        text: "dark"
        }
    ]
    const sliderRef = useRef(null);
    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(false);
    
    const checkScroll = () => {
        const slider = sliderRef.current;
        if (slider) {
            setShowLeft(slider.scrollLeft > 10);
            setShowRight(slider.scrollLeft < slider.scrollWidth - slider.clientWidth - 10);
        }
    }

    useEffect(() => {
        checkScroll();
    }, []);
    
    const scrollLeft = () => {
        sliderRef.current.scrollBy({
            left: -380,
            behavior : "smooth"
        });
        setTimeout(checkScroll, 300);
    }
    
    const scrollRight = () => {
        sliderRef.current.scrollBy({
            left: 380,
            behavior : "smooth"
        });
        setTimeout(checkScroll, 300);
    }

    return(
        <section className="shop-section">
            <h2>The Apple experience. <span>Do even more with Apple products and services.</span></h2>
            <div className="slider-container">
                {
                    showLeft && 
                        <button className="btn left-btn" onClick={scrollLeft}>
                            <img src={left_arrow} alt="left arrow"/>
                        </button>
                }
                <div className="slider" ref={sliderRef} onScroll={checkScroll}>
                    {
                        service.map((item, index) => (
                            <div key={index} className={ `card ${item.text}`} style={{ backgroundImage: `url(${item.image})` }}>
                                <div className="card-info">
                                    {
                                        item.tag ? (
                                            <p className="badge">{item.tag}</p>
                                        ) : (
                                            <div className="spacer"/>
                                        )
                                    }
                                    <h3>{item.title}</h3>
                                    <p className="subtitle">{item.desc}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
                {
                    showRight && 
                        <button className="btn right-btn" onClick={scrollRight}>
                            <img src={right_arrow} alt="right arrow"/>
                        </button>
                }
            </div>
        </section>
    )
}

export default Experience;