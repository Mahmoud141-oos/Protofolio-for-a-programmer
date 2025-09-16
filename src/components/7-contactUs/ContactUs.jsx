import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
    Container,
    Row,
    Col,
    Form,
    FormGroup,
    Input,
    Button
} from 'reactstrap';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { HashLink } from 'react-router-hash-link';
import "./ContactUs.css"

// links
const Links = [
    { id: 1, page: "Latest Builds", path: "/#latestbuilds" },
    { id: 2, page: "Process", path: "/#process" },
    { id: 3, page: "Services", path: "/#services" },
    { id: 4, page: "Contact Us", path: "/#contactus" },
    { id: 5, page: "Projects", path: "/projects" },
]


const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm('service_i7r61hk', 'template_or9rl0p', form.current, {
                publicKey: '3EcBLW_SlflwM-9aF',
            })
            .then(
                () => {
                    console.log('SUCCESS!');
                },
                (error) => {
                    console.log('FAILED...', error);
                },
            );

        e.target.reset();
    };


    return (
        <section style={{ backgroundColor: '#0c0b0b', color: '#fff', padding: '60px 0' }} id="contactus" data-aos="fade-up">
            <Container>
                <h2 className="text-center mb-5">Contact Us</h2>

                <Row>
                    {/* معلومات التواصل */}
                    <Col md="5" className="mb-4">
                        <p><span style={{ color: '#f36b5b', fontWeight: 'bold' }}>Email:</span> info@gmail.com</p>
                        <p><span style={{ color: '#f36b5b', fontWeight: 'bold' }}>Phone:</span> 012133133131</p>
                        <p><span style={{ color: '#f36b5b', fontWeight: 'bold' }}>Address:</span> 23 street newyork</p>
                    </Col>

                    {/* نموذج التواصل */}
                    <Col md="7">
                        <Form innerRef={form} onSubmit={sendEmail}>
                            <Row>
                                <Col md="6">
                                    <FormGroup>
                                        <Input type="text" name='user-name' placeholder="Name" className="form-control custom-placeholder" style={{ background: '#f36b5b', border: 'none', color: '#fff' }} />
                                    </FormGroup>
                                </Col>
                                <Col md="6">
                                    <FormGroup>
                                        <Input type="text" name='company' placeholder="Company" className="form-control custom-placeholder" style={{ background: '#f36b5b', border: 'none', color: '#fff' }} />
                                    </FormGroup>
                                </Col>
                            </Row>

                            <Row>
                                <Col md="6">
                                    <FormGroup>
                                        <Input type="email" name='email' placeholder="Email" className="form-control custom-placeholder" style={{ background: '#f36b5b', border: 'none', color: '#fff' }} />
                                    </FormGroup>
                                </Col>
                                <Col md="6">
                                    <FormGroup>
                                        <Input type="text" name='phone' placeholder="Phone" className="form-control custom-placeholder" style={{ background: '#f36b5b', border: 'none', color: '#fff' }} />
                                    </FormGroup>
                                </Col>
                            </Row>

                            <FormGroup>
                                <Input type="textarea" rows="4" name='message' placeholder="Message" className="form-control custom-placeholder" style={{ background: '#f36b5b', border: 'none', color: '#fff' }} />
                            </FormGroup>

                            <Button
                                style={{
                                    backgroundColor: '#7c4d3a',
                                    border: 'none',
                                    padding: '10px 20px'
                                }}
                                type="submit"
                                value="Send"
                            >
                                Send Message
                            </Button>
                        </Form>
                    </Col>
                </Row>

                {/* Footer */}
                <Row className="pt-5 mt-5 border-top text-center text-md-start">
                    <Col md="4" className="mb-3">
                        <HashLink smooth to="/#navBar" className="text-white text-decoration-none"><h5>AlAqili <span style={{ fontWeight: '300' }}>creative</span></h5></HashLink>
                    </Col>

                    <Col md="4" className="mb-3">
                        <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-md-start">
                            {
                                Links.map((item) => (
                                    <HashLink key={item.id} smooth to={item.path} className="text-secondary text-decoration-none">{item.page}</HashLink>
                                ))
                            }
                        </div>
                    </Col>

                    <Col md="4" className="mb-3 d-flex justify-content-center justify-content-md-end gap-3">
                        <a href="#" className="text-white"><FaFacebookF /></a>
                        <a href="#" className="text-white"><FaInstagram /></a>
                        <a href="#" className="text-white"><FaLinkedinIn /></a>
                    </Col>
                </Row>

                <p className="text-center text-muted mt-4 mb-0" style={{ fontSize: '13px' }}>
                    © 2022 Your Name — Email: info@alaqilicreative.com
                </p>
            </Container>
        </section>
    );
};

export default Contact;
