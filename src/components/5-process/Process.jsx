// Import Libraries
import { Col, Container, Row } from "reactstrap"
import { FaFigma, FaGoogle } from "react-icons/fa"
import { SiWebflow } from "react-icons/si"
import { IoSettings } from "react-icons/io5"


// Import Styles
import "./Process.css"

const Process = () => {
    return (
        <div className="how-done-section" id="process">
            <Container>
                <h1>How it's done.</h1>
                <Row>
                    <Col className="right-how-done-section">
                        <div className="apparent-div">
                            <div className="icon-apparent-div">
                                <FaFigma color="#f87765" className="icon-how-done"/>
                            </div>
                            <div className="info-apparent-div">
                                <h4>UX/UI Design</h4>
                                <p>Where concepts turn into a strategic user-experience.</p>
                            </div>
                        </div>

                        <div className="hidden-div" />

                        <div className="apparent-div">
                            <div className="icon-apparent-div">
                                <IoSettings color="#f87765" className="icon-how-done"/>
                            </div>
                            <div className="info-apparent-div">
                                <h4>System Automation</h4>
                                <p>Where busywork gets delegated.</p>
                            </div>
                        </div>

                        <div className="hidden-div" />
                    </Col>

                    <Col className="left-how-done-section">
                        <div className="hidden-div" />

                        <div className="apparent-div">
                            <div className="icon-apparent-div">
                                <SiWebflow color="#f87765" className="icon-how-done"/>
                            </div>
                            <div className="info-apparent-div">
                                <h4>Webflow Development</h4>
                                <p>Where design turns into code.</p>
                            </div>
                        </div>

                        <div className="hidden-div" />

                        <div className="apparent-div">
                            <div className="icon-apparent-div">
                                <FaGoogle color="#f87765" className="icon-how-done"/>
                            </div>
                            <div className="info-apparent-div">
                                <h4>SEO</h4>
                                <p>Where customers come flooding in.</p>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Process