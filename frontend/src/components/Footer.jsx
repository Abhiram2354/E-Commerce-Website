const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>ProShop &copy; {currentYear}</p>
    </footer>
  );
};

export default Footer;
