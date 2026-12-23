import PageHeadder from "../components/PageHeadder";
import { Link } from "react-router-dom";
// import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
// import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Hamburger from "hamburger-react";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Loader from "../Loader/Loader";
import { useLoadingWithRefresh } from "../hooks/useLoadingWithRefresh";
import Lottie from "react-lottie";
import "../assets/css/style.css";
import WOW from "wowjs";
import aboutusAnimation from "../assets/lottie/aboutus.json";

const AboutUs = () => {
    const { loading } = useLoadingWithRefresh();

    useEffect(() => {
		new WOW.WOW({
			live: false,
		}).init();
	});

    const [lottieState, setLottieState] = useState({
        isStopped: false,
        isPaused: false,
    });

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: aboutusAnimation,
        rendererSettings: {
            preserveAspectRatio: "xMidYMid slice",
        },
    };
    return loading ? (
        <Loader />
    ) : (
        <div>
            <style
                dangerouslySetInnerHTML={{
                    __html: `.ie-panel {
                        display: none;            
                        background: #212121;            
                        padding: 10px 0;            
                        box-shadow: 3px 3px 5px 0 rgba(0, 0, 0, .3);            
                        clear: both;            
                        text-align: center;            
                        position: relative;            
                        z-index: 1;        
                    }        
                    html.ie-10 .ie-panel,        
                    html.lt-ie-10 .ie-panel {            
                        display: block;        
                    }`,
                }}
            />

            <div className="page">
                {/* Page Header*/}
                <PageHeadder quote="A Few Words About Us" showYouAre={false} />
                {/* Who we Are*/}
                <section class="section section-md">
                    <div class="container">
                        <div class="row row-50 align-items-center">
                            <div class="col-md-8 col-lg-7 wow fadeInLeft">
                                <h2>We're a Passionate Team of Innovators!</h2>
                                <p class="text-gray-900">
                                    MIBAiO was conceptualized in 2020 to
                                    simplify everyday living.
                                    <br />
                                    We want homes, offices, restaurants and
                                    other institutions to get smarter where
                                    functions like safety, energy efficiency &
                                    convenience could be managed by smart,
                                    space-saving automation solutions.
                                </p>
                                <br />
                                <p class="text-gray-900">
                                    Using intensive research and developing
                                    products based on futuristic tech, we have
                                    engineered products that can
                                    transform/upgrade residential & commercial
                                    properties across India.
                                    <br />
                                    <br /> From scheduling appliances to
                                    controlling devices from anywhere in the
                                    world, our product has been carefully
                                    crafted to ensure that you can easily
                                    upgrade to a comfortable, smarter and
                                    luxurious lifestyle!
                                </p>
                            </div>
                            <div class="col-md-4 col-lg-5 wow fadeInRight">
                                <Lottie
                                    options={defaultOptions}
                                    isStopped={lottieState.isStopped}
                                    isPaused={lottieState.isPaused}
                                />
                                {/* <lottie-player
                                    className="lottie-animate"
                                    src="https://assets6.lottiefiles.com/packages/lf20_qbmtrbg9.json"
                                    // background="transparent"
                                    speed={1}
                                    hover
                                    loop
                                    autoPlay
                                ></lottie-player> */}
                            </div>
                        </div>
                    </div>
                </section>
                {/* About*/}
                <section class="section section-md bg-gray-100">
                    <div class="container">
                        <div class="isotope row designTextContainer row-30">
                            <div class="col-12 col-sm-6 col-md-4 isotope-item wow fadeInLeft">
                                <div class="block-ratio block-ratio-1">
                                    <div class="block-ratio-dummy"></div>
                                    <div class="block-ratio-content">
                                        <div class="box-custom-1">
                                            <h2>12+</h2>
                                            <h4 class="extra-lighter">
                                                Team <br /> Members
                                            </h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-12 col-sm-6 col-md-8 isotope-item wow fadeInRight">
                                <div class="block-ratio block-ratio-3">
                                    <div class="block-ratio-dummy"></div>
                                    <div
                                        class="block-ratio-content bg-image"
                                        style={{
                                            backgroundImage:
                                                "url(/assets/img/about-1-770x426.jpg)",
                                        }}
                                    ></div>
                                </div>
                            </div>
                            <div class="col-12 col-sm-6 col-md-4 isotope-item wow fadeInLeft">
                                <div class="block-ratio block-ratio-2">
                                    <div class="block-ratio-dummy"></div>
                                    <div
                                        class="block-ratio-content bg-image"
                                        style={{
                                            backgroundImage:
                                                "url(/assets/img/about-2-369x432.jpg)",
                                        }}
                                    ></div>
                                </div>
                            </div>
                            <div class="col-12 col-sm-6 col-md-4 isotope-item wow fadeInLeft">
                                <div class="block-ratio block-ratio-1">
                                    <div class="block-ratio-dummy"></div>
                                    <div
                                        class="block-ratio-content bg-image"
                                        style={{
                                            backgroundImage:
                                                "url(/assets/img/about-3-370x251.jpg)",
                                        }}
                                    ></div>
                                </div>
                            </div>
                            {/* <div class="col-12 col-sm-6 col-md-4 isotope-item">
                                <div class="block-ratio block-ratio-1">
                                    <div class="block-ratio-dummy"></div>
                                    <div
                                        class="block-ratio-content bg-image"
                                        style={{
                                            backgroundImage:
                                                "url(/assets/img/about-4-370x251.jpg)",
                                        }}
                                    ></div>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </section>

                <section class="section oh">
                    <div class="container">
                        <div class="row justify-content-center justify-content-lg-between">
                            <div class="col-md-10 col-lg-5 col-xl-4 wow fadeInLeft">
                                <div class="section-md">
                                    <span class="normal-2 text-primary font-weight-bold text-uppercase wow fadeIn">
                                        Our History
                                    </span>
                                    <h2>Our Path to Global Success</h2>
                                    <p class="big offset-top-3">
                                        Our Research paper has been published in
                                        IEEE Xplore® Journal.
                                    </p>
                                    <a
                                        class="button button-secondary button-winona"
                                        href="https://ieeexplore.ieee.org/document/9410775"
                                    >
                                        Read Research
                                    </a>
                                </div>
                            </div>
                            <div class="col-md-10 col-lg-7 wow fadeInRight">
                                <div class="timeline-classic timeline-classic_1">
                                    <div class="timeline-classic-item">
                                        <div class="timeline-classic-item-inner">
                                            <div class="timeline-classic-item-decoration"></div>
                                            <p class="timeline-classic-title">
                                                <span class="text-primary">
                                                    February 2020.
                                                </span>
                                                <span>The Early Days</span>
                                            </p>
                                            <div class="timeline-classic-text">
                                                <p>
                                                    MIB-AIO was in the ideation
                                                    stage where our founder was
                                                    doing his research on it as
                                                    a final year BE project.
                                                    This is when we realised our
                                                    project could be made into a
                                                    commercial product.{" "}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="timeline-classic-item">
                                        <div class="timeline-classic-item-inner">
                                            <div class="timeline-classic-item-decoration"></div>
                                            <p class="timeline-classic-title">
                                                <span class="text-primary">
                                                    April 2021.
                                                </span>
                                                <span>Establishment</span>
                                            </p>
                                            <div class="timeline-classic-text">
                                                <p>
                                                    On the Auspicious day of
                                                    Gudhi Padwa (New Year), Our
                                                    Company was incorporated
                                                    officially by Govt of India.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="timeline-classic-item">
                                        <div class="timeline-classic-item-inner">
                                            <div class="timeline-classic-item-decoration"></div>
                                            <p class="timeline-classic-title">
                                                <span class="text-primary">
                                                    August 2021.
                                                </span>
                                                <span>Startup Incubation</span>
                                            </p>
                                            <div class="timeline-classic-text">
                                                <p>
                                                    Our company, Mibaio Elmec
                                                    Smart Automation Pvt Ltd got
                                                    incubated at PICT-EDC and we
                                                    started our offline
                                                    operations.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="timeline-classic-item">
                                        <div class="timeline-classic-item-inner">
                                            <div class="timeline-classic-item-decoration"></div>
                                            <p class="timeline-classic-title">
                                                <span class="text-primary">
                                                    August 2023.
                                                </span>
                                                <span>
                                                    Product Launch
                                                </span>
                                            </p>
                                            <div class="timeline-classic-text">
                                                <p>
                                                    Xtension 4S commercially available for sale.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section about-testimonials" aria-labelledby="about-testimonials-heading">
                    <div className="showcase-container">
                        <h2 id="about-testimonials-heading">What our customers say</h2>
                        <div className="about-testimonials-grid">
                            <figure className="about-testimonial">
                                <blockquote><p>With MIBAiO installed at my house, I am tension free of all the appliances as I have the real time status on my phone screen and can control it from anywhere in the world!.</p></blockquote>
                                <figcaption>
                                    <img src="/images/testimonials-1-102x102.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
                                    <div><strong>Mr. Prasad S</strong><span>Regular Customer</span></div>
                                </figcaption>
                            </figure>
                            <figure className="about-testimonial">
                                <blockquote><p>The Voice control feature is really cool! Setting up lights and scenes whenever guests arrives puts an impression.</p></blockquote>
                                <figcaption>
                                    <img src="/images/testimonials-2-102x102.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
                                    <div><strong>Ms. Swati K</strong><span>Regular Customer</span></div>
                                </figcaption>
                            </figure>
                            <figure className="about-testimonial">
                                <blockquote><p>As promised, MIBAiO has upgraded my lifestyle and my appliances. I like the automatic scheduling feature which runs exactly at time set which delivers me an delightful experience!. Kudos to MIBAiO team!!</p></blockquote>
                                <figcaption>
                                    <img src="/images/testimonials-3-102x102.jpg" alt="" width="44" height="44" loading="lazy" decoding="async" />
                                    <div><strong>Ms. Ankita R</strong><span>Regular Customer</span></div>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                </section>

                {/* People Ready to Change the World */}

                {/* Testimonials*/}

                {/* Our Investors*/}

            </div>
            <div className="snackbars" id="form-output-global" />
        </div>
    );
};

export default AboutUs;
