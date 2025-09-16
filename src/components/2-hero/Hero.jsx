import { Col, Container, Row } from "reactstrap"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


// import styles
import "./Hero.css"


const Hero = () => {
    return (
        <div className="hero-section">
            <Container>
                <Row>
                    <Col xl={7} md={6} sm={12} className="right-section">
                        <p>web design <span>//</span> webflow development <span>//</span> seo</p>
                        <h1>web developer portfolio .</h1>
                        <h4>We build marketing websites that help you sell on autopilot.</h4>
                        <button>Let's Talk</button>
                    </Col>
                    <Col xl={5} md={6} sm={12} className="left-section">
                        <DotLottieReact
                            src="https://lottie.host/eb1bd8df-bfa2-491a-810c-f5b5843728bf/sKBi6CrXdD.lottie"
                            loop
                            autoplay
                            className="hero-animation"
                        />
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Hero