/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text */
// The "Before" site intentionally reproduces 2010-era problems: unoptimized <img> tags,
// missing alt text, table layout, no clear call to action and buried contact details.
import DemoBar from "@/components/DemoBar";

export default function BeforePage() {
  return (
    <>
      <DemoBar current="before" />
      <div className="legacy">
        <div id="wrapper">
          <div id="header">
            <img src="/images/before/header-dining.jpg" />
            <div className="logo">Ferraro&apos;s</div>
            <div className="tagline">~ Authentic Italian Cuisine Since 1987 ~</div>
            <div className="phone-badge">Call Us: (555) 014-2290</div>
          </div>

          <div id="nav">
            <a href="#" className="active">Home</a>
            <a href="#">About Us</a>
            <a href="#">Our Menu</a>
            <a href="#">Specials</a>
            <a href="#">Catering</a>
            <a href="#">Photo Gallery</a>
            <a href="#">Guestbook</a>
            <a href="#">Links</a>
            <a href="#">Contact Us</a>
          </div>

          <div className="ticker">
            <span>
              *** NOW OPEN SUNDAYS!!! *** Ask about our CATERING for all occasions *** Gift Certificates
              Available *** Try our NEW Seafood Linguine *** Thank you for 23 wonderful years!!! ***
            </span>
          </div>

          <table className="layout">
            <tbody>
              <tr>
                <td className="sidebar">
                  <div className="box">
                    <h3>Quick Links</h3>
                    <div className="inner">
                      <ul>
                        <li><a href="#">Lunch Menu</a></li>
                        <li><a href="#">Dinner Menu</a></li>
                        <li><a href="#">Wine List (PDF)</a></li>
                        <li><a href="#">Catering Menu (PDF)</a></li>
                        <li><a href="#">Driving Directions</a></li>
                        <li><a href="#">Employment</a></li>
                      </ul>
                    </div>
                  </div>

                  <div className="box">
                    <h3>Hours of Operation</h3>
                    <div className="inner">
                      Mon-Thurs: 11am - 9pm
                      <br />
                      Fri-Sat: 11am - 10pm
                      <br />
                      Sunday: 12pm - 8pm
                      <br />
                      <i>*Hours may vary on holidays</i>
                    </div>
                  </div>

                  <div className="box">
                    <h3>Join our E-mail Club!</h3>
                    <div className="inner">
                      Sign up to receive our monthly newsletter and special offers!!
                      <input type="text" defaultValue="Enter your e-mail" />
                      <button type="button">Submit</button>
                    </div>
                  </div>

                  <div className="box">
                    <h3>Photo Gallery</h3>
                    <div className="flash">
                      You need to upgrade your Flash Player to view this content.
                      <br />
                      Click here to download.
                    </div>
                  </div>

                  <div className="box counter">
                    <div className="inner">
                      You are visitor #
                      <br />
                      <b>0042137</b>
                    </div>
                  </div>

                  <p style={{ fontSize: 9, color: "#a59a80", textAlign: "center" }}>
                    Best viewed in Internet Explorer 8 at 1024x768 resolution
                  </p>
                </td>

                <td className="content">
                  <h1>~*~ Welcome to Ferraro&apos;s Italian Restaurant! ~*~</h1>
                  <p className="center">
                    <span className="blink">NEW!</span> Now accepting Visa, MasterCard &amp; Discover!
                  </p>

                  <div className="hr-fancy" />

                  <div className="photo">
                    <img src="/images/before/pizza.jpg" />
                    <small>Our famous pizza!!</small>
                  </div>
                  <p>
                    Welcome to the official website of Ferraro&apos;s Italian Restaurant! We are a family owned
                    and operated restaurant serving the Maplewood Heights area since 1987. Our recipes have been
                    passed down through three generations of the Ferraro family, starting with Nonna Rosa who
                    came over from Naples with nothing but a suitcase and her wooden spoon. Today her
                    grandchildren continue the tradition of serving delicious homemade Italian food in a warm
                    and friendly atmosphere.
                  </p>
                  <p>
                    At Ferraro&apos;s we believe that good food brings people together. Whether you are
                    stopping by for a quick lunch, celebrating a birthday or anniversary, or planning a large
                    party, our friendly staff will make you feel like part of the family. We make our pasta
                    fresh every morning and our sauces are simmered for hours using only the finest
                    ingredients. Come in and taste the difference!
                  </p>
                  <p>
                    Please browse our website to learn more about our restaurant, view our menu, and see
                    pictures from our dining room. Don&apos;t forget to sign our guestbook! Click{" "}
                    <a href="#">here</a> to download our full menu (PDF, 4.2 MB, requires Adobe Reader).
                  </p>
                  <div className="clear" />

                  <h2>This Week&apos;s Specials</h2>
                  <div className="photo left">
                    <img src="/images/before/shrimp-pasta.jpg" />
                    <small>Shrimp Linguine</small>
                  </div>
                  <table className="specials" style={{ width: "auto", minWidth: 380 }}>
                    <thead>
                      <tr>
                        <th>Day</th>
                        <th>Special</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Monday</td><td>Spaghetti &amp; Meatballs</td><td>$11.95</td></tr>
                      <tr><td>Tuesday</td><td>Chicken Parmigiana</td><td>$13.95</td></tr>
                      <tr><td>Wednesday</td><td>Seafood Linguine</td><td>$16.95</td></tr>
                      <tr><td>Thursday</td><td>Lasagna Bolognese</td><td>$12.95</td></tr>
                      <tr><td>Fri &amp; Sat</td><td>Veal Marsala</td><td>$18.95</td></tr>
                    </tbody>
                  </table>
                  <p style={{ marginTop: 6, fontSize: 10, color: "#999" }}>
                    *Specials not valid with any other offer. Prices subject to change without notice.
                  </p>
                  <div className="clear" />

                  <h2>Catering &amp; Private Parties</h2>
                  <div className="photo">
                    <img src="/images/before/spaghetti-fork.jpg" />
                    <small>Mmmm!!</small>
                  </div>
                  <p>
                    Ferraro&apos;s offers full catering services for weddings, showers, graduations, office
                    parties and more! Our banquet room seats up to 40 guests. Trays available in half and full
                    sizes. Please call the restaurant for pricing and availability. A deposit is required for
                    all parties of 10 or more.
                  </p>
                  <p>
                    <b>Reservations:</b> We accept reservations by phone only during business hours. Walk-ins
                    are always welcome!
                  </p>
                  <div className="clear" />

                  <h2>Guestbook</h2>
                  <div className="guestbook">
                    &quot;Best lasagna in town!!! We come every Friday.&quot; <b>- Linda M.</b>
                  </div>
                  <div className="guestbook">
                    &quot;Great food and service, the tiramisu is to die for.&quot; <b>- Mike &amp; Sharon</b>
                  </div>
                  <p>
                    <a href="#">Sign our Guestbook</a> | <a href="#">View all 212 entries</a>
                  </p>

                  <h2>Contact Us</h2>
                  <table className="contact-form">
                    <tbody>
                      <tr><td>Name:</td><td><input type="text" /></td></tr>
                      <tr><td>E-mail:</td><td><input type="text" /></td></tr>
                      <tr><td>Phone:</td><td><input type="text" /></td></tr>
                      <tr>
                        <td>How did you hear about us?</td>
                        <td>
                          <select defaultValue="Please Select">
                            <option>Please Select</option>
                            <option>Yellow Pages</option>
                            <option>Newspaper</option>
                            <option>Friend</option>
                            <option>Internet</option>
                          </select>
                        </td>
                      </tr>
                      <tr><td>Comments:</td><td><textarea rows={4} /></td></tr>
                      <tr>
                        <td />
                        <td>
                          <button type="button" className="btn-old">Submit</button>{" "}
                          <button type="button" className="btn-old">Reset</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="photo" style={{ float: "none", display: "inline-block", marginTop: 12 }}>
                    <img src="/images/before/tiramisu.jpg" />
                    <small>Homemade Tiramisu</small>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <div id="footer">
            <a href="#">Home</a> | <a href="#">About Us</a> | <a href="#">Menu</a> | <a href="#">Specials</a> |{" "}
            <a href="#">Catering</a> | <a href="#">Contact Us</a>
            <br />
            <br />
            Ferraro&apos;s Italian Restaurant &bull; 412 Linden Avenue &bull; Maplewood Heights &bull; (555)
            014-2290
            <br />
            &copy; 2010 Ferraro&apos;s Italian Restaurant. All Rights Reserved. | Last Updated: 03/14/2011
            <div className="webring">Website designed by Tony&apos;s Web Designs</div>
          </div>
        </div>
      </div>
    </>
  );
}
