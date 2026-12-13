import Image from 'next/image';
import styles from './Sections.module.css';

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className={`shell ${styles.story}`}>
                <div className={styles.photos}>
                    <Image
                        src="/media/me/court-2.jpg"
                        alt="Cagri on an outdoor basketball court"
                        width={430}
                        height={580}
                        sizes="(min-width: 850px) 26vw, 54vw"
                    />
                    <Image
                        src="/media/me/court-1.jpg"
                        alt="Cagri lining up a shot"
                        width={300}
                        height={360}
                        sizes="(min-width: 850px) 18vw, 36vw"
                    />
                </div>
                <div>
                    <h2>
                        Off the <i className="accent-italic">clock</i>
                    </h2>
                    <p>
                        I grew up playing basketball. I still love the competition, but the part that stuck with me
                        is what happens between games.
                    </p>
                    <blockquote>“The rep you don’t feel like doing is the one that counts.”</blockquote>
                    <p>
                        It’s how I approach engineering, too. I like going back to a release, seeing where people
                        got stuck and taking another shot at it.
                    </p>
                </div>
            </div>
        </section>
    );
}
