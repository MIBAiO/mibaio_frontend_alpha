const Product_details = () => {
    return (
        <div>
        <div className="tabs">
            <h3 style={{ fontWeight: 'bold', color: '#0accbe', textAlign: 'center', marginBottom: '10px' }}>What the Manufacturer has
                to say?</h3>
            <input type="radio" name="tabs" id="tab1" defaultChecked />
            <label htmlFor="tab1" id="tab-l1">
                <i className="fas fa-book" /><span>Overview</span>
            </label>
            <input type="radio" name="tabs" id="tab2" />
            <label htmlFor="tab2" id="tab-l2">
                <i className="fas fa-microchip" /><span>Specifications</span>
            </label>
            <input type="radio" name="tabs" id="tab3" />
            <label htmlFor="tab3" id="tab-l3">
                <i className="fas fa-comments" /><span>Reviews</span>
            </label>
            <div id="tab-content1" className="tab-content">
                <p style={{ textAlign: 'center' }}>
                </p><div className="container">
                    <div className="row row-50 justify-content-xl-between align-items-center">
                        <div className="col-md-8 col-lg-7 col-xl-6 wow fadeInLeftSmall">
                            <div className="unit unit-spacing-1 align-items-center">
                                <div className="unit-left">
                                    <div className="icon icon-style-1 mdi mdi-microphone" />
                                </div>
                                <div className="unit-body">
                                    <h3>Voice Control</h3>
                                </div>
                            </div>
                            <div className="block-4 offset-top-4">
                                <p className="big" />
                                <blockquote className="quote-light">
                                    <div className="quote-light-mark linearicons-quote-open" />
                                    <div className="quote-light-text">
                                        <p>Forgot to switch off the fan of your room before going out? No worries!
                              <br />Get
                              the best home automation experience at MIBAiO which provides a truely
                              hands-free
                              control of your home appliances from anywhere
                            </p>
                                    </div>
                                </blockquote>
                            </div>
                        </div>
                        <div className="col-md-4 col-lg-5 wow fadeInRightSmall right-pattern" id="Voice">
                            <div className="slick-slider slick-slider-phone-frame-2 slick-style-1" data-focus-behaviour="true" data-arrows="true" data-loop="false" data-dots="false" data-swipe="false" data-speed={700} data-initial-slide={1} data-items={2} data-sm-items={2} data-md-items={2} data-lg-items={2} data-xl-items={2} data-xxl-items={2}>
                                <div className="item">
                                    <div className="phone-frame-2"><img className="phone-frame-2-outer" src="images/iphonex-mockup-1-261x520.png" alt="" width={261} height={520} />
                                        <div className="phone-frame-2-inner" style={{ backgroundImage: 'url(images/VoiceControliphone-frame-3-inner-8-300x650.png)' }}>
                                        </div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="phone-frame-2 feature"><img className="phone-frame-2-outer" src="images/iphonex-mockup-1-261x520.png" alt="" width={261} height={520} />
                                        <div className="phone-frame-2-inner" style={{ backgroundImage: 'url(images/iphone-frame-3-inner-1-300x650.png)' }}>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row row-50 justify-content-xl-between align-items-center flex-md-row-reverse">
                        <div className="col-md-8 col-lg-7 col-xl-6 wow fadeInRightSmall">
                            <div className="unit unit-spacing-1 align-items-center">
                                <div className="unit-left">
                                    <div className="icon icon-style-1 mdi mdi-plus-network" />
                                </div>
                                <div className="unit-body">
                                    <h4 style={{ fontSize: '32px' }}>Self-reliant lifestyle</h4>
                                </div>
                            </div>
                            <div className="block-4 offset-top-4">
                                <p className="big">With inspiration from "आत्मनिर्भर भारत अभियान", we are comitted to
                                provide
                                our customers a
                          truely self-reliant (आत्मनिर्भर) experience using MIBAiO.</p>
                                <ul className="list-marked list-marked_secondary">
                                    <li>Easily manage home appliances without struggling to move from your position</li>
                                    <li>Hands-free experience with voice control feature</li>
                                    <li>Establish a reliable network with our secure IoT cloud and your existing
                                    appliances
                          </li>
                                </ul>
                                <div className="group-buttons-responsive group-middle" />
                            </div>
                        </div>
                        <div className="col-md-4 col-lg-5 wow fadeInLeftSmall left-pattern">
                            <div className="slick-slider slick-slider-phone-frame-2 slick-style-1" data-focus-behaviour="true" data-arrows="true" data-loop="false" data-dots="false" data-swipe="false" data-speed={700} data-initial-slide={0} data-items={2} data-sm-items={2} data-md-items={2} data-lg-items={2} data-xl-items={2} data-xxl-items={2}>
                                <div className="item">
                                    <div className="phone-frame-2"><img className="phone-frame-2-outer" src="images/iphonex-mockup-1-261x520.png" alt="" width={261} height={520} />
                                        <div className="phone-frame-2-inner" style={{ backgroundImage: 'url(images/phone-image-3-227x492.jpg)' }}>
                                        </div>
                                        <div className="tooltip-point" data-toggle="tooltip" data-placement="top" data-class="tooltip-light" title="Perfect smarthome solution" style={{ position: 'absolute', top: '47%', left: '35.9%' }} />
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="phone-frame-2"><img className="phone-frame-2-outer" src="images/iphonex-mockup-1-261x520.png" alt="" width={261} height={520} />
                                        <div className="phone-frame-2-inner" style={{ backgroundImage: 'url(images/iphone-frame-3-inner-1-300x650.png)' }}>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row row-50 justify-content-xl-between align-items-center">
                        <div className="col-md-8 col-lg-7 col-xl-6 wow fadeInLeftSmall">
                            <div className="unit unit-spacing-1 align-items-center">
                                <div className="unit-left">
                                    <div className="icon icon-style-1 mdi mdi-harddisk" />
                                </div>
                                <div className="unit-body">
                                    <h3>Customize your App</h3>
                                </div>
                            </div>
                            <div className="block-4 offset-top-4">
                                <p className="big">Design your mobile application according to your choice of colors.
                                Improve
                                your lifestyle
                          routines and manage it better.</p>
                                <blockquote className="quote-light">
                                    <div className="quote-light-mark linearicons-quote-open" />
                                    <div className="quote-light-text">
                                        <p>Customize your App preferences by going to Settings -&gt; Personalization. And
                                        get
                                        the best home
                              automation experience you truely deserve!</p>
                                    </div>
                                </blockquote>
                            </div>
                        </div>
                        <div className="col-md-4 col-lg-5 wow fadeInRightSmall right-pattern">
                            <div className="slick-slider slick-slider-phone-frame-2 slick-style-1" data-focus-behaviour="true" data-arrows="true" data-loop="false" data-dots="false" data-swipe="false" data-speed={700} data-initial-slide={1} data-items={2} data-sm-items={2} data-md-items={2} data-lg-items={2} data-xl-items={2} data-xxl-items={2}>
                                <div className="item">
                                    <div className="phone-frame-2"><img className="phone-frame-2-outer" src="images/iphonex-mockup-1-261x520.png" alt="" width={261} height={520} />
                                        <div className="phone-frame-2-inner" style={{ backgroundImage: 'url(images/iphone-frame-3-inner-1-300x650.png)' }}>
                                        </div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="phone-frame-2"><img className="phone-frame-2-outer" src="images/iphonex-mockup-1-261x520.png" alt="" width={261} height={520} />
                                        <div className="phone-frame-2-inner" style={{ backgroundImage: 'url(images/iphone-frame-3-inner-1-300x650.png)' }}>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <p />
            </div>
            <div id="tab-content2" className="tab-content">
                <p style={{ textAlign: 'center' }}>Cascading Style Sheets (CSS) is a style sheet language used for
                describing the look and formatting of a
                  document written in a markup language.</p>
            </div>
            <div id="tab-content3" className="tab-content">
                <p style={{ textAlign: 'center' }}>jQuery is a fast, small, and feature-rich JavaScript library. It makes
                things like HTML document traversal
                and manipulation, event handling, animation, and Ajax much simpler with an easy-to-use API that
                works across
                  a multitude of browsers.</p>
            </div>
        </div>
        </div>
    );
}

export default Product_details;