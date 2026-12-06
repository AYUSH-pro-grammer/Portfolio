import { Link } from "react-router-dom";
import "./legal.css";
import Foot from "../../components/fotter/Foot";

type Kind = "privacy" | "cookies";

const UPDATED = "6 December 2026";

function Privacy() {
  return (
    <>
      <h1 className="legalTitle">Privacy Policy</h1>
      <p className="legalUpdated">Last updated {UPDATED}</p>

      <p>
        This is my personal portfolio and blog. I don't run accounts, ads or analytics here, and I
        don't sell or share anything about you. This page lists the few places where information
        does change hands.
      </p>

      <h2>The contact form</h2>
      <p>
        When you send a message from the <Link to="/contact">contact page</Link>, your name, email
        address and message go to <a href="https://formsubmit.co" target="_blank" rel="noopener noreferrer">FormSubmit</a>,
        which forwards them to my inbox. I only use them to reply to you. If you'd like me to delete
        our conversation, email me and I will.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted on <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel</a>.
        Like any web server, it keeps short-lived technical logs (such as your IP address, browser and
        the page you asked for) to keep the site running and secure. I don't use these logs to
        identify anyone.
      </p>

      <h2>Fonts</h2>
      <p>
        Text on the site uses fonts from <a href="https://developers.google.com/fonts/faq/privacy" target="_blank" rel="noopener noreferrer">Google Fonts</a>,
        so your browser asks Google's servers for them. Google receives your IP address as part of
        that request.
      </p>

      <h2>Links to other sites</h2>
      <p>
        Pages link to GitHub, LinkedIn, X and the live projects I've built. Those sites have their
        own privacy policies once you leave this one.
      </p>

      <h2>Questions</h2>
      <p>
        Email <a href="mailto:ayushpro1428@gmail.com">ayushpro1428@gmail.com</a> with any question
        about this policy. See also the <Link to="/cookies">Cookie Policy</Link>.
      </p>
    </>
  );
}

function Cookies() {
  return (
    <>
      <h1 className="legalTitle">Cookie Policy</h1>
      <p className="legalUpdated">Last updated {UPDATED}</p>

      <p>
        This site doesn't set any cookies, and it doesn't use tracking pixels, analytics or
        advertising scripts. There's nothing to accept or turn off, which is why you won't see a
        cookie banner.
      </p>

      <h2>Third parties</h2>
      <p>
        Fonts load from Google Fonts, and the contact form submits to FormSubmit. Neither sets a
        cookie while you browse this site. If you follow a link to another site — GitHub, LinkedIn,
        X or one of my live projects — that site may use its own cookies.
      </p>

      <h2>If this changes</h2>
      <p>
        If I ever add analytics or anything else that uses cookies, I'll update this page first.
        Read how I handle the little information I do receive in the{" "}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </>
  );
}

export default function LegalPage({ kind }: { kind: Kind }) {
  return (
    <div className="legalPage">
      <article className="legalBody">{kind === "privacy" ? <Privacy /> : <Cookies />}</article>
      <Foot />
    </div>
  );
}
