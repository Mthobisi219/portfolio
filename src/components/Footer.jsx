import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Mthobisi Mkhwanazi. Built with React & Vite.</p>
    </footer>
  );
}

export default Footer;