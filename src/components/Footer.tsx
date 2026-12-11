const Footer = () => {
  return (
    <footer className="py-8 border-t border-neutral-200/80 dark:border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400 dark:text-neutral-500 font-mono">
      <span>Prannav Panta</span>
      <span>{new Date().getFullYear()}</span>
    </footer>
  );
};

export default Footer;
