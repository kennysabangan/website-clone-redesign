/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text */
// Built to look and behave like a 2009 small-business site: full-size photos in tiny boxes,
// missing alt text, table layout, the menu in a PDF and bookings by phone only.
import DemoBar from "@/components/DemoBar";

const TABS = ["Home", "About Us", "Menu", "Wine List", "Specials", "Catering", "Photos", "Directions", "Contact"];

const SPECIALS = [
  ["Tuesday", "Spaghetti & Meatballs", "$11.95"],
  ["Wednesday", "Chicken Parmigiana", "$13.95"],
  ["Thursday", "Shrimp Linguine", "$16.95"],
  ["Fri & Sat", "Veal Marsala", "$18.95"],
  ["Sunday", "Lasagna Bolognese", "$12.95"],
];

export default function OriginalPage() {
  return (
    <>
      <DemoBar current="original" />
      <div className="old">
        <div id="wrapper">
          <div id="banner">
            <img src="/photos/old/header.jpg" />
            <div className="name">Ferraro&apos;s Trattoria</div>
            <div className="welcome">Welcome to our website!!!</div>
            <div className="call">
              Call Us Today!
              <br />
              <b>(212) 555-0148</b>
            </div>
          </div>

          <div id="nav">
            {TABS.map((t, i) => (
              <a key={t} href="#" className={i === 0 ? "active" : undefined}>
                {t}
              </a>
            ))}
          </div>

          <div className="ticker">
            <span>
              *** Now booking holiday parties *** Call us today *** Gift Certificates available *** Ask about our
              CATERING for all occasions *** NOW OPEN SUNDAYS!!! ***
            </span>
          </div>

          <table className="layout">
            <tbody>
              <tr>
                <td className="sidebar">
                  <div className="box">
                    <h3>Hours of Operation</h3>
                    <div className="inner">
                      Mon: CLOSED
                      <br />
                      Tues-Thurs: 5pm - 10:30pm
                      <br />
                      Fri-Sat: 5pm - 11:30pm
                      <br />
                      Sunday: 4:30pm - 10pm
                      <br />
                      <i>*Hours may vary on holidays</i>
                    </div>
                  </div>

                  <div className="award">
                    Voted
                    <br />
                    <b>
                      &quot;Best Italian
                      <br />
                      in town!&quot;
                    </b>
                    <br />
                    3 years in a row!!
                  </div>

                  <div className="box">
                    <h3>Quick Links</h3>
                    <div className="inner">
                      <ul>
                        <li><a href="#">Lunch Menu (PDF)</a></li>
                        <li><a href="#">Dinner Menu (PDF)</a></li>
                        <li><a href="#">Wine List (PDF)</a></li>
                        <li><a href="#">Driving Directions</a></li>
                        <li><a href="#">Sign our Guestbook</a></li>
                        <li><a href="#">Employment</a></li>
                      </ul>
                    </div>
                  </div>

                  <div className="box">
                    <h3>Join our E-mail Club!</h3>
                    <div className="inner">
                      Sign up for our monthly newsletter and special offers!!
                      <input type="text" defaultValue="Enter your e-mail" />
                      <button type="button">Submit</button>
                    </div>
                  </div>

                  <div className="counter">
                    You are visitor
                    <br />
                    <b>004821</b>
                  </div>

                  <p className="tiny">
                    Best viewed in Internet Explorer 7
                    <br />
                    at 1024 x 768
                  </p>
                </td>

                <td className="content">
                  <h1>Welcome to Ferraro&apos;s Trattoria!</h1>
                  <p>
                    <b className="red">NEW!</b> We now accept Visa, MasterCard &amp; Discover!
                  </p>
                  <hr />

                  <table className="photos">
                    <tbody>
                      <tr>
                        <td><img src="/photos/old/pizza.jpg" /><small>Our Famous Pizza!!</small></td>
                        <td><img src="/photos/old/carbonara.jpg" /><small>Homemade Pasta</small></td>
                        <td><img src="/photos/old/tiramisu.jpg" /><small>Mmmm... Dessert!</small></td>
                      </tr>
                    </tbody>
                  </table>

                  <p>
                    Welcome to the official website of Ferraro&apos;s Trattoria! We are a family owned and operated
                    restaurant proudly serving New York since 1998. Our recipes have been passed down through three
                    generations of the Ferraro family. Whether you are stopping by for a quick bite, celebrating a
                    birthday or anniversary, or planning a large party, our friendly staff will make you feel like
                    part of the family!
                  </p>
                  <p className="big">
                    <a href="#">Click here to view our menu (PDF)</a>
                  </p>
                  <p>
                    <i>(4.2 MB, requires Adobe Reader. Click </i>
                    <a href="#">here</a>
                    <i> to download Adobe Reader)</i>
                  </p>

                  <h2>This Week&apos;s Specials</h2>
                  <table className="specials">
                    <thead>
                      <tr><th>Day</th><th>Special</th><th>Price</th></tr>
                    </thead>
                    <tbody>
                      {SPECIALS.map(([day, dish, price]) => (
                        <tr key={day}><td>{day}</td><td>{dish}</td><td>{price}</td></tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="fine">*Specials not valid with any other offer. Prices subject to change without notice.</p>

                  <h2>Reservations</h2>
                  <p className="reservations">
                    We accept reservations <u>BY PHONE ONLY</u> during business hours. Please call{" "}
                    <b>(212) 555-0148</b> and ask for Tony. If no one answers please leave a message and we will try
                    to call you back. A deposit is required for all parties of 10 or more.
                  </p>

                  <h2>Catering &amp; Private Parties</h2>
                  <table className="photos">
                    <tbody>
                      <tr>
                        <td><img src="/photos/old/shrimp-pasta.jpg" /><small>Shrimp Linguine</small></td>
                        <td><img src="/photos/old/chef.jpg" /><small>Our Chef at work!</small></td>
                      </tr>
                    </tbody>
                  </table>
                  <p>
                    Ferraro&apos;s offers full catering services for weddings, showers, graduations, office parties and
                    more! Trays available in half and full sizes. Please call the restaurant for pricing.
                  </p>

                  <h2>Contact Us</h2>
                  <table className="contact">
                    <tbody>
                      <tr><td>Name:</td><td><input type="text" /></td></tr>
                      <tr><td>E-mail:</td><td><input type="text" /></td></tr>
                      <tr><td>Comments:</td><td><textarea rows={3} /></td></tr>
                      <tr>
                        <td />
                        <td><button type="button">Submit</button> <button type="button">Reset</button></td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>

          <div id="footer">
            {TABS.map((t, i) => (
              <span key={t}>
                {i > 0 && " | "}
                <a href="#">{t}</a>
              </span>
            ))}
            <p>
              Ferraro&apos;s Trattoria, 418 Cornelia Street, New York, NY 10014
              <br />
              Copyright &copy; 2009 Ferraro&apos;s Trattoria. All Rights Reserved. Last updated: 11/03/2009
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
