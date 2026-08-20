import { Link } from "react-router-dom"; // <-- add this at the top

export default function Header({ totalItems, onCartClick }) {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>URBAN THREADS 🛍️</h1>

      <nav style={styles.nav}>
        <Link to="/" style={styles.navLink}>Home</Link> {/* changed a -> Link, href -> to */}
        <Link to="/shop" style={styles.navLink}>Shop</Link>
        <Link to="/login" style={styles.navLink}>Login</Link>
      </nav>

      <button style={styles.cartBtn} onClick={onCartClick}>
        🛒 Cart ({totalItems})
      </button>
    </header>
  )
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: '#fff', borderBottom: '1px solid #eee' },
  title: { margin: 0 },
  nav: { display: 'flex', gap: '20px' },
  navLink: { textDecoration: 'none', color: '#000' },
  cartBtn: { padding: '10px 20px', cursor: 'pointer' }
}