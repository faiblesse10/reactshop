
import './App.css';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import {Nav,Card ,CardGroup,} from "react-bootstrap"

function App() {
  return (
    <div className="App">
    
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#Home">Home</Nav.Link>
            <Nav.Link href="#Contact">Contact</Nav.Link>
            <Nav.Link href="#Product">Product</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* hero-card */}

    <Card className="bg-dark text-white">
      <Card.Img src="https://images.unsplash.com/photo-1560243562-f480284a881f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
       alt="Card image" />
      <Card.ImgOverlay>
        <Card.Title>Card title</Card.Title>
        <Card.Text>
          This is a wider card with supporting text below as a natural lead-in
          to additional content. This content is a little bit longer.
        </Card.Text>
        <Card.Text>Last updated 3 mins ago</Card.Text>
      </Card.ImgOverlay>
    </Card>
    <h1>Products</h1>
    <CardGroup>
      <Card>
        <Card.Img variant="top" src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ym91dGlxdWUlMjB2JUMzJUFBdGVtZW50fGVufDB8fDB8fHww"
         />
        <Card.Body>
          <Card.Title>Card title</Card.Title>
          <Card.Text>
            This is a wider card with supporting text below as a natural lead-in
            to additional content. This content is a little bit longer.
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted">Last updated 3 mins ago</small>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Img variant="top" src="https://plus.unsplash.com/premium_photo-1661319067088-61e0b9e079b0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
         />
        <Card.Body>
          <Card.Title>Card title</Card.Title>
          <Card.Text>
            arrivage pour femme tout les modèles sont disponible
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted">Last updated 3 mins ago</small>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Img variant="top" src="https://plus.unsplash.com/premium_photo-1664202526336-9edbfc8e2886?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
         />
        <Card.Body>
          <Card.Title>Card title</Card.Title>
          <Card.Text>
            This is a wider card with supporting text below as a natural lead-in
            to additional content. This card has even longer content than the
            first to show that equal height action.
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted">Last updated 3 mins ago</small>
        </Card.Footer>
      </Card>
    </CardGroup>
    
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} — Mon Projet</p>

      <div style={styles.links}>
        <a href="mailto:tonemail@example.com" style={styles.link}>Email</a>
        <a href="https://facebook.com" target="_blank" rel="noreferrer" style={styles.link}>Facebook</a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={styles.link}>LinkedIn</a>
        <a href="/contact" style={styles.link}>Contact</a>
      </div>
    </footer>
    


    </div>
  );
}
const styles = {
  footer: {
    backgroundColor: "#222",
    color: "#fff",
    textAlign: "center",
    padding: "15px",
    marginTop: "40px"
  },
  links: {
    marginTop: "8px",
    display: "flex",
    justifyContent: "center",
    gap: "15px"
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "14px"
  }
};
export default App;
