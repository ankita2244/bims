import React from "react";
import { Form, Row, Col, Card } from "react-bootstrap";

export default function AddStudent() {
  return (
    <div>
      <h4 className="mb-4">Add Student</h4>

      {/*  Student Profile Section */}
      <Card className="mb-4">
        <Card.Header>Student Profile</Card.Header>
        <Card.Body>
          <Form>
            <Row className="mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Student Name*</Form.Label>
                  <Form.Control type="text" placeholder="Enter Student Name" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Father Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter Father Name" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Mother Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter Mother Name" />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Roll Number</Form.Label>
                  <Form.Control type="text" placeholder="Enter Roll Number" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Category</Form.Label>
                  <Form.Select>
                    <option>General</option>
                    <option>OBC</option>
                    <option>SC/ST</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Sub Category</Form.Label>
                  <Form.Select>
                    <option>EWS</option>
                    <option>PWD</option>
                     <option>Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
             

            <Row className="mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Sex*</Form.Label>
                  <Form.Select>
                    <option>Male</option>
                    <option>Female</option>
                  
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Allotment Letter No</Form.Label>
                  <Form.Control type="text" placeholder="Enter Allotment No" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Seat Allotment Date</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Admission date</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
              </Col>
             <Col md={4}>
                <Form.Group>
                  <Form.Label>Date of issue</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
              </Col>
               <Col md={4}>
                <Form.Group>
                  <Form.Label>Bond</Form.Label>
                  <Form.Select>
                    <option>Bond</option>
                    <option>No Bond</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Row className="mb-3">
              <Col md={4}>
              <Form.Group>
                  <Form.Label>10th standard Details</Form.Label>
                  <Form.Control type="text" placeholder="10th Board" />
                </Form.Group>
              </Col>
               <Col md={4}>
                <Form.Group>
                  <Form.Label></Form.Label>
                  <Form.Control type="text" placeholder="Year of passing(10th)" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label></Form.Label>
                  <Form.Control type="text" placeholder="10th Percentage/CGPA" />
                </Form.Group>
              </Col>
              
               
           
              
               
            </Row>
             <Row className="mb-3">
              <Col md={4}>
              <Form.Group>
                  <Form.Label>12th standard Details</Form.Label>
                  <Form.Control type="text" placeholder="12th Board" />
                </Form.Group>
              </Col>
               <Col md={4}>
                <Form.Group>
                  <Form.Label></Form.Label>
                  <Form.Control type="text" placeholder="Year of passing(12th)" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label></Form.Label>
                  <Form.Control type="text" placeholder="12th Percentage/CGPA" />
                </Form.Group>
              </Col>
               
            </Row>
           <Row className="mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Entrance Type</Form.Label>
                  <Form.Select>
                    <option>Neet-UG</option>
                    <option>Neet-PG</option>
                    <option>State Medical Entrance</option>
                    <option>College Level Entrance</option>
                    <option>Management Quota</option>
                     <option>Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Category Pool</Form.Label>
                  <Form.Select>
                    <option>Central Pool Quota</option>
                    <option>State Quota</option>
                    
                  </Form.Select>
                </Form.Group>
              </Col>
               
              <Col md={4}>
                <Form.Group>
                  <Form.Label>College Registration no</Form.Label>
                  <Form.Control type="text" placeholder="Enter registration no" />
                </Form.Group>
              </Col>
              
               
            </Row>
            <Row className="mb-3">
               <Col md={4}>
                <Form.Group>
                  <Form.Label>Permanent  Address</Form.Label>
                  <Form.Control type="text" placeholder="Enter address" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Local  Address</Form.Label>
                  <Form.Control type="text" placeholder="Enter address" />
                </Form.Group>
              </Col>

            </Row>
           
           
          </Form>
        </Card.Body>
      </Card>

      {/*  Contact Info */}
      <Card className="mb-4">
        <Card.Header>Student Contact Information</Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Label>Mobile No*</Form.Label>
              <Form.Control placeholder="Enter Mobile No" />
            </Col>
            <Col md={4}>
              <Form.Label>Phone No</Form.Label>
              <Form.Control placeholder="Enter Phone No" />
            </Col>
            <Col md={4}>
              <Form.Label>Email*</Form.Label>
              <Form.Control placeholder="Enter Email" />
            </Col>
          </Row>
          

        </Card.Body>
      </Card>

      {/*  Parent Info */}
      <Card className="mb-4">
        <Card.Header>Parent Contact Information</Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={4}>
              <Form.Label>Mobile No</Form.Label>
              <Form.Control placeholder="Enter Mobile No" />
            </Col>
            <Col md={4}>
              <Form.Label>Phone No</Form.Label>
              <Form.Control placeholder="Enter Phone No" />
            </Col>
            <Col md={4}>
              <Form.Label>Email</Form.Label>
              <Form.Control placeholder="Enter Email" />
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/*  Surety Info */}
      <Card className="mb-4">
        <Card.Header>Surety Information</Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={3}>
              <Form.Label>Surety Name 1</Form.Label>
              <Form.Control placeholder="Enter Surety Name 1" />
            </Col>
            <Col md={3}>
              <Form.Label>ID of Surety 1</Form.Label>
              <Form.Control placeholder="Enter ID" />
            </Col>
            <Col md={3}>
              <Form.Label>Mobile No 1</Form.Label>
              <Form.Control placeholder="Enter Mobile No" />
            </Col>
            <Col md={3}>
              <Form.Label>Email 1</Form.Label>
              <Form.Control placeholder="Enter Email" />
            </Col>
          </Row>
          <Row className="mb-3">
            <Col md={3}>
            <Form.Label>Land line no 1</Form.Label>
              <Form.Control placeholder="Enter Line no" />
              </Col>
              <Col md={3}>
            <Form.Label>Address 1</Form.Label>
              <Form.Control placeholder="Enter Address" />
              </Col>

          </Row>

          <Row>
            <Col md={3}>
              <Form.Label>Surety Name 2</Form.Label>
              <Form.Control placeholder="Enter Surety Name 2" />
            </Col>
            <Col md={3}>
              <Form.Label>ID of Surety 2</Form.Label>
              <Form.Control placeholder="Enter ID" />
            </Col>
            <Col md={3}>
              <Form.Label>Mobile No 2</Form.Label>
              <Form.Control placeholder="Enter Mobile No" />
            </Col>
            <Col md={3}>
              <Form.Label>Email 2</Form.Label>
              <Form.Control placeholder="Enter Email" />
            </Col>
          </Row>
          <Row className="mb-3">
            <Col md={3}>
            <Form.Label>Land line no 2</Form.Label>
              <Form.Control placeholder="Enter Line no" />
              </Col>
              <Col md={3}>
            <Form.Label>Address 2</Form.Label>
              <Form.Control placeholder="Enter Address" />
              </Col>

          </Row>
        </Card.Body>
      </Card>
    </div>
  );
}
