export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} Batido Bar · Proyecto de Diego Ferreiro Couceiro 2ºDAW</p>
        <p>
          <a href="tel:+34000000000">000 00 00 00</a> ·{' '}
          <a href="mailto:hola@batidobar.example">hola@batidobar.example</a>
        </p>
      </div>
    </footer>
  );
}