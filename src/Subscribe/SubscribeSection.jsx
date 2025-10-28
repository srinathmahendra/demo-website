import React, { useState } from "react";
import "./SubscribeSection.css";

const SubscribeSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        alert("Thank you for subscribing!");
        setEmail("");
      } else {
        alert("Error saving email. Try again later.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server not responding");
    }
  };

  return (
    <section className="subscribe-section">
      <div className="subscribe-container">
        <div className="subscribe-left">
          <h2>Subscribe</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur sadipscing elit, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna.
          </p>
          <form onSubmit={handleSubmit} className="subscribe-form">
            <input
              type="email"
              placeholder="Enter your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe Now ►</button>
          </form>
        </div>

        <div className="subscribe-right">
          <img
            src="https://previews.123rf.com/images/alexandraklestova/alexandraklestova2103/alexandraklestova210300005/164945120-subscribe-email-newsletter-vector-web-page-template-social-media-marketing-banner-laptop-screen.jpg"
            alt="Subscribe Illustration"
          />
        </div>
      </div>
    </section>
  );
};

export default SubscribeSection;
