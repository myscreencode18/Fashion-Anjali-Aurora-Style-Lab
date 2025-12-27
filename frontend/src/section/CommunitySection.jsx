import SocialWall from "../components/collab/SocialWall";
import AMAForm from "../components/collab/AMAForm";
import NewsletterForm from "../components/collab/NewsletterForm";
import ContactForm from "../components/collab/ContactForm";
 import { FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
const CommunitySection = () => {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-[var(--color-bg)]">
      <h2 className="heading-primary text-4xl md:text-5xl mb-6 text-center">
        Community & Connect
      </h2>
      <p className="text-body text-muted text-center max-w-2xl mx-auto mb-12">
        Join the community, ask questions, subscribe for updates, or get in touch directly.
      </p>

      {/* Top Horizontal Space */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-24">
        {/* Left: Social Wall */}
        <div className="flex-1">
          <SocialWall />
        </div>

        {/* Right: Social Buttons + Newsletter */}
      

<div className="flex flex-col gap-4">
  
  <a
    href="https://instagram.com/anjali.aurora"
    target="_blank"
    className="flex items-center gap-3 group"
  >
    <FaInstagram className="text-xl text-[var(--color-accent-cyan)] group-hover:scale-110 transition" />
    <span className="text-sm text-muted group-hover:text-[var(--color-accent-cyan)] transition">
      Instagram
    </span>
  </a>

  <a
    href="https://youtube.com/@anjali.aurora"
    target="_blank"
    className="flex items-center gap-3 group"
  >
    <FaYoutube className="text-xl text-[var(--color-accent-cyan)] group-hover:scale-110 transition" />
    <span className="text-sm text-muted group-hover:text-[var(--color-accent-cyan)] transition">
      YouTube
    </span>
  </a>

  <a
    href="https://twitter.com/anjali.aurora"
    target="_blank"
    className="flex items-center gap-3 group"
  >
    <FaTwitter className="text-xl text-[var(--color-accent-cyan)] group-hover:scale-110 transition" />
    <span className="text-sm text-muted group-hover:text-[var(--color-accent-cyan)] transition">
      Twitter
    </span>
  </a>

</div>

      </div>

      {/* Bottom Horizontal Space */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Left: AMA */}
        <div className="flex-1">
          <h3 className="heading-secondary text-2xl mb-4">Ask Me Anything</h3>
          <AMAForm />
        </div>

        {/* Right: Contact + About Snippet */}
        <div className="flex-1 flex flex-col gap-8">
          <div>
            <h3 className="heading-secondary text-2xl mb-4">Contact Me</h3>
            <ContactForm />
          </div>

          <div className="bg-[var(--color-tertiary-earth)] p-6 rounded-xl">
            <h3 className="heading-secondary text-xl mb-2">About Me</h3>
            <p className="text-body">
              Hello! I’m Anjali Aurora, a fashion influencer blending global trends with Indore’s local aesthetics. Connect with me, share your stories, and join our growing community!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
