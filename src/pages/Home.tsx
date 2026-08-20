import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.overlay}></div>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>URBAN THREADS</h1>
          <p style={styles.heroSubtitle}>Streetwear that speaks louder than words</p>
          <Link to="/shop" style={styles.heroBtn}>Shop Now</Link>
        </div>
      </section>

      {/* FEATURED SECTION */}
      <section style={styles.featured}>
        <h2 style={styles.heading}>New Drops</h2>
        <p style={styles.text}>Cop the latest streetwear before it sells out</p>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    height: '80vh',
    backgroundImage: `url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070')`, // city streetwear bg
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative' as const,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff'
  },
  overlay: {
    position: 'absolute' as const,
    top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.5)' // dark overlay so text is readable
  },
  heroContent: {
    position: 'relative' as const,
    textAlign: 'center' as const,
    zIndex: 1
  },
  heroTitle: { fontSize: '4rem', margin: 0, letterSpacing: '3px' },
  heroSubtitle: { fontSize: '1.2rem', margin: '10px 0 30px 0' },
  heroBtn: { 
    padding: '15px 40px', 
    background: '#fff', 
    color: '#000', 
    textDecoration: 'none', 
    borderRadius: '8px', 
    fontWeight: 'bold',
    fontSize: '1.1rem'
  },
  featured: { padding: '60px 20px', textAlign: 'center' as const },
  heading: { fontSize: '2rem', marginBottom: '10px' },
  text: { color: '#666' }
}