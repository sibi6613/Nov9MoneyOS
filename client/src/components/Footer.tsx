import { Heart, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-8">
        <div className="py-12 text-center">
          <p className="text-lg text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
            Built with <Heart className="w-5 h-5 text-destructive fill-destructive" /> by three friends who were tired of not knowing where their money went.
          </p>
        </div>
        
        <div className="py-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground">
            © 2024 Mani. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Twitter"
              data-testid="link-twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
              data-testid="link-linkedin"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            
            <a
              href="mailto:hello@mani.app"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Contact Us"
              data-testid="link-contact"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
