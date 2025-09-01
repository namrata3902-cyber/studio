import ContactForm from "@/components/ContactForm";
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import Link from "next/link";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">Get in Touch</h1>
                    <p className="text-lg text-muted-foreground">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision. If you have a project in mind, want to collaborate, or just want to say hi, feel free to reach out.
                    </p>
                    <div className="space-y-4">
                        <Link href="mailto:contact@modelshowcase.com" className="flex items-center group">
                            <Mail className="h-5 w-5 mr-3 text-primary"/>
                            <span className="text-foreground group-hover:text-primary transition-colors">contact@modelshowcase.com</span>
                        </Link>
                        <div className="flex items-center space-x-4 pt-2">
                            <h3 className="text-sm font-semibold">Find me on:</h3>
                            <div className="flex items-center space-x-4">
                                <Link href="#" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                    <Github className="h-6 w-6" />
                                </Link>
                                <Link href="#" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                    <Twitter className="h-6 w-6" />
                                </Link>
                                <Link href="#" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                                    <Linkedin className="h-6 w-6" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
