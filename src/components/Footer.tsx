export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-8 px-4">
      <div className="container mx-auto text-center">
        <p className="text-muted-foreground">
          &copy; {new Date().getFullYear()} Offotechword. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};
