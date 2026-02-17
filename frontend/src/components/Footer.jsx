import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <h3>BlogHub</h3>
          <p>A modern platform for sharing your thoughts and stories.</p>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} BlogHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
