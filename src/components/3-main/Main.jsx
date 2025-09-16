// Import Libraries
import { Col, Container, Row } from "reactstrap"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


// import styles
import "./Main.css"

const Main = () => {
    return (
        <div className="main-section">
            <Container>
                <Row className="main-row">
                    <Col xl={8} className="left-main-section"> 
                        <DotLottieReact
                            src="https://lottie.host/42b0c716-571e-42ff-9127-5fd160b90b9a/4TZrRVFw0l.lottie"
                            loop
                            autoplay
                            className="main-animation"
                        />
                    </Col>
                    <Col xl={4} className="right-main-section"> 
                    <button>the dream</button>
                    <p>Imagin having your sales team on the job 24/7, interacting with an endless steam of ready-to-buy visitors.</p>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Main