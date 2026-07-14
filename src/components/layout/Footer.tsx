import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-primary pt-[96px] pb-[32px] border-t border-border-subtle relative z-10 surface-light">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-[24px]">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-display font-bold text-[20px] mb-[8px] text-text-primary">Chaitanya Krishna Reddy</h3>
            <p className="text-text-secondary text-[14px]">Software Engineer & AI Developer</p>
          </div>
          
          <div className="flex space-x-[24px]">
            <a href="https://github.com/Chaitanyakrishna294" target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors">
              <span className="sr-only">GitHub</span>
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/chevuru-chaitanya-krishna-reddy-bb3281274" target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin size={20} />
            </a>
            <a href="mailto:chaitanyakrishna294@gmail.com" className="text-text-secondary hover:text-text-primary transition-colors">
              <span className="sr-only">Email</span>
              <Mail size={20} />
            </a>
          </div>
        </div>
        <div className="mt-[32px] pt-[32px] border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-[16px]">
          <p className="text-text-secondary text-[14px]">
            © {new Date().getFullYear()} Chaitanya Krishna Reddy. All rights reserved.
          </p>
          <p className="text-text-secondary text-[14px] flex items-center gap-1">
            Built with <span className="text-primary font-bold">React</span> & <span className="text-primary font-bold">GSAP</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
