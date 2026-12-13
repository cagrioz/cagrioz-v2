import { site } from '../../data/site';
import { ArrowUpRight, SocialIcon } from '../ui/Icon';
import styles from './Sections.module.css';

export default function Contact() {
    return (
        <section id="contact" className={styles.contact}>
            <div className="shell">
                <p className={styles.available}>{site.availability}</p>
                <h2>
                    What are you <i className="accent-italic">building?</i>
                </h2>
                <p className={styles.ask}>
                    Send me the AI feature you’re planning or the step where customers drop off. I’ll tell you what
                    I’d try first.
                </p>
                <div className="flex flex-wrap gap-4 mt-8">
                    <a href={`mailto:${site.email}`} className="btn btn-primary !bg-white !text-ink">
                        {site.email} <ArrowUpRight size={17} />
                    </a>
                    <a
                        href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-dark"
                    >
                        <SocialIcon name="whatsapp" size={16} /> WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
}
