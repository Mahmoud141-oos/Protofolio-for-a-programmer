// Import Libraries
import { Col, Container, Row } from 'reactstrap'

// Import styles
import "./Services.css"

const Webflow = () => {
    return (
        <div className="webflow-section" id='services'>
            <Container>
                <h1>Why Webflow ?</h1>
                <Row>
                    <Col className='card-webflow-section'>
                        <div className="info-webflow-section">
                            <h6>REASON 1</h6>
                            <h3>Next-Level Storytelling</h3>
                        </div>
                        <div className="img-webflow-section"><img src="src\assets\webflow_img_1.png" alt="" /></div>
                        <div className="discription-webflow-section">
                            <p>
                                Unleash the visuals and experiences that
                                rnodern web design has to offer. Webflow turns
                                your wildest of ideas into strategic customer-
                                experiences.
                            </p>
                        </div>
                    </Col>
                    <Col className='card-webflow-section'>
                        <div className="info-webflow-section">
                            <h6>REASON 2</h6>
                            <h3>Unbelievable Performance</h3>
                        </div>
                        <div className="img-webflow-section"><img src="src\assets\webflow_img_2.png" alt="" /></div>
                        <div className="discription-webflow-section">
                            <p>
                                Hosted on an ultra-fast global CDN. Webflow goes
                                full steam ahead with load speed, uptirne. asset
                                optimization, and SEO. All without ever needing to
                                instan a patch or upload a server configuration.
                            </p>
                        </div>
                    </Col>
                    <Col className='card-webflow-section'>
                        <div className="info-webflow-section">
                            <h6>REASON 3</h6>
                            <h3>Developer-Free Tweaks</h3>
                        </div>
                        <div className="img-webflow-section"><img src="src\assets\webflow_img_3.png" alt="" /></div>
                        <div className="discription-webflow-section">
                            <p>
                                Webflow's 'Editor Mode' allows any team member
                                to update content as they please without wreaking
                                havoc or paying pooplo like us to fix it.
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Webflow