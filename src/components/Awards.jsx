import teamPhoto from '../assets/awards/bobathon-team.webp'
import trophyPhoto from '../assets/awards/bobathon-trophy.webp'
import presentingPhoto from '../assets/awards/bobathon-presenting.webp'
import ibpapPhoto from '../assets/awards/ibpap-finalists.webp'
import './Awards.css'

const features = [
  'On-device text detection that catches harmful phrases in Tagalog, Taglish and English',
  'A Chrome extension that blocks adult and phishing sites, backed by a URL model trained on 650,000 links from a Kaggle dataset',
  'A live parent dashboard with Soft and Critical alerts',
  "Quick pairing between the child's PC and the parent's dashboard with a 6-digit code or QR scan",
  'A friendly mascot that gently nudges the child without exposing any details',
]

// The organizer's own write-up of the results, linked as proof of the win.
const ICS_ANNOUNCEMENT = 'https://www.ics.com.ph/news/ibm-bobathon-at-university-of-cebu-building-applications-with-ai'
// ICS's own Facebook recap of the Cebu event (a video post).
const ICS_RECAP = 'https://www.facebook.com/ICS.Official/posts/1714472107357058/'

const teammates = ['Benedict Avenido', 'John Elton Geromo', 'Jaycee Kent Cabansag', 'Alexandre Paquibot']

export default function Awards() {
  return (
    <section id="awards" className="panel panel-yellow">
      <div className="seam" />
      <div className="wrapper">
        <h2 className="heading rise">Built it in two days. <em>Won it.</em></h2>

        <article className="award">
          <div className="award-copy">
            <span className="award-ribbon">Champion</span>
            <h3 className="award-title">ICS × IBM Bobathon 2026</h3>
            <p className="award-meta">Future Builders: From Ideas to Impact · Nov 19–20, 2026 · University of Cebu</p>

            <p className="award-lede">
              Our team built <strong>BobEye</strong>, a child-safety guardian for Filipino families. It watches
              for grooming, threats and harmful sites on a child's PC and alerts the parent in seconds, without
              the screen ever leaving the device.
            </p>

            <blockquote className="award-quote" cite={ICS_ANNOUNCEMENT}>
              <p>
                &ldquo;Taking first place was BobEye, a privacy-first tool designed to help protect children from
                online grooming, threats, and potentially harmful websites.&rdquo;
              </p>
              <footer>
                Integrated Computer Systems, Inc. · Dec 3, 2026 ·{' '}
                <a href={ICS_ANNOUNCEMENT} target="_blank" rel="noreferrer">Read the announcement ↗</a>{' '}
                · <a href={ICS_RECAP} target="_blank" rel="noreferrer">Event recap on Facebook ↗</a>
              </footer>
            </blockquote>

            <ul className="award-features">
              {features.map(f => <li key={f}>{f}</li>)}
            </ul>

            <p className="award-note">
              Built with IBM Bob, IBM's AI coding assistant, and privacy-first throughout: everything is checked
              on the child's device, and explicit images are blurred before anything is sent.
            </p>

            <p className="award-team">
              With {teammates.slice(0, -1).join(', ')} and {teammates.at(-1)}. Organized by Integrated
              Computer Systems, Inc. and IBM.
            </p>
          </div>

          <div className="award-gallery">
            <figure className="award-photo photo-team">
              <img src={teamPhoto} alt="The BobEye team holding the champion's trophy and certificates at the ICS × IBM Bobathon" width="1400" height="788" loading="lazy" decoding="async" />
            </figure>
            <figure className="award-photo photo-trophy">
              <img src={trophyPhoto} alt="The Bobathon champion's trophy, certificate of participation and winner's card" width="480" height="853" loading="lazy" decoding="async" />
            </figure>
            <figure className="award-photo photo-pitch">
              <img src={presentingPhoto} alt="The team presenting BobEye to the judges" width="1000" height="562" loading="lazy" decoding="async" />
            </figure>
          </div>
        </article>

        <article className="award award-secondary">
          <figure className="award-photo photo-ibpap">
            <img src={ibpapPhoto} alt="Participants of Can You HackIT? The IBPAP Challenge in Cebu, gathered on stage at CIT University" width="1400" height="934" loading="lazy" decoding="async" />
          </figure>
          <div className="award-copy">
            <span className="award-ribbon ribbon-finalist">Finalist</span>
            <h3 className="award-title">Can You HackIT: The IBPAP Challenge</h3>
            <p className="award-meta">Cebu · IT &amp; Business Process Association of the Philippines (IBPAP) · CIT University</p>
            <p className="award-lede">
              Reached the finals of the Cebu edition of <strong>Can You HackIT</strong>, IBPAP&apos;s
              hackathon for student developers, hosted at Cebu Institute of Technology – University.
            </p>
            <p className="award-credit">Photo: CIT University</p>
          </div>
        </article>
      </div>
    </section>
  )
}
